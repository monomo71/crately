"""HTTP playback over SMB with bounded reads and a short-lived RAM cache."""

from __future__ import annotations

import errno
import re
from collections import OrderedDict
from contextlib import ExitStack, contextmanager
from io import BytesIO
from os import SEEK_END
from threading import BoundedSemaphore, Lock
from time import monotonic

import smbclient
from anyio import CancelScope, to_thread
from starlette.datastructures import Headers
from starlette.responses import Response, StreamingResponse
from starlette.types import Receive, Scope, Send

from downtify.library.storage_probe import smb_connection
from downtify.library.storage_publish import media_relative_path
from downtify.player.samba_media import SambaFile, open_samba_media

_FIRST_CHUNK_SIZE = 128 * 1024
_CHUNK_SIZE = 1024 * 1024
_CACHE_READS = BoundedSemaphore(2)
_SINGLE_RANGE = re.compile(r'bytes=(\d{0,20})-(\d{0,20})', re.IGNORECASE)


class NasPlaybackCache:
    """Hold only recently used media. The NAS remains the permanent store."""

    max_file_size = 12 * 1024 * 1024
    max_bytes = 48 * 1024 * 1024
    lifetime = 300

    def __init__(self):
        self._lock = Lock()
        self._files = OrderedDict()
        self._bytes = 0

    def _expire(self, now):
        for key, (expires, data) in list(self._files.items()):
            if expires <= now:
                self._bytes -= len(data)
                del self._files[key]

    def get(self, key):
        with self._lock:
            self._expire(monotonic())
            entry = self._files.get(key)
            if entry is None:
                return None
            self._files.move_to_end(key)
            return entry[1]

    def put(self, key, data):
        if not data or len(data) > min(self.max_file_size, self.max_bytes):
            return
        with self._lock:
            now = monotonic()
            self._expire(now)
            old = self._files.pop(key, None)
            if old:
                self._bytes -= len(old[1])
            while self._bytes + len(data) > self.max_bytes:
                _, (_, evicted) = self._files.popitem(last=False)
                self._bytes -= len(evicted)
            self._files[key] = (now + self.lifetime, data)
            self._bytes += len(data)


nas_playback_cache = NasPlaybackCache()


@contextmanager
def _open_media(candidate, password, relative):
    rel = media_relative_path(relative)
    with ExitStack() as stack:
        try:
            native = stack.enter_context(
                open_samba_media(candidate, password, rel)
            )
        except OSError:
            pass
        else:
            yield native
            return
    with smb_connection(candidate, password) as (root, cache):
        target = '\\'.join((root, *rel.parts))
        with smbclient.open_file(
            target, 'rb', connection_cache=cache
        ) as media:
            size = media.seek(0, SEEK_END)
            yield media, size


def _byte_range(header: str, size: int) -> tuple[int, int] | None:
    """Parse one inclusive range. Unsupported syntax is served in full."""
    match = _SINGLE_RANGE.fullmatch(header.strip())
    if not match:
        return None
    first, last = match.groups()
    if not first and not last:
        return None
    if not first:
        suffix = int(last)
        if suffix and size:
            return max(0, size - suffix), size - 1
        raise ValueError('unsatisfiable range')
    start = int(first)
    end = min(int(last), size - 1) if last else size - 1
    if start > end:
        raise ValueError('unsatisfiable range')
    return start, end


class SmbMediaResponse(Response):
    """Serve a known, authorized NAS library path. The caller authorizes it."""

    def __init__(
        self, candidate: dict, password: str, relative: str, *, media_type: str
    ) -> None:
        super().__init__(media_type=media_type)
        self._media = _open_media(candidate, password, relative)
        self._key = (tuple(sorted(candidate.items())), relative)

    def cache_image(self, media, size):
        if size <= 0 or size > nas_playback_cache.max_file_size:
            return None
        media.seek(0)
        data = media.read(size)
        if len(data) == size:
            nas_playback_cache.put(self._key, data)
            return data
        return None

    async def __call__(
        self, scope: Scope, receive: Receive, send: Send
    ) -> None:
        cached = nas_playback_cache.get(self._key)
        if cached is not None:
            self.headers['X-Crately-NAS-Reader'] = 'cache'
            await self._serve(
                BytesIO(cached), len(cached), scope, receive, send, cached=True
            )
            return
        try:
            media, size = await to_thread.run_sync(self._media.__enter__)
        except ValueError:
            await Response(status_code=404)(scope, receive, send)
            return
        except Exception as exc:
            code = 404 if getattr(exc, 'errno', None) == errno.ENOENT else 503
            await Response(status_code=code)(scope, receive, send)
            return

        self.headers['X-Crately-NAS-Reader'] = (
            'samba' if isinstance(media, SambaFile) else 'python'
        )
        try:
            if (
                self.media_type.startswith('image/')
                and scope['method'] != 'HEAD'
            ):
                image = await to_thread.run_sync(self.cache_image, media, size)
                if image is not None:
                    media = BytesIO(image)
            await self._serve(media, size, scope, receive, send)
        finally:
            # Release the session on client disconnect as well as normal EOF.
            with CancelScope(shield=True):
                await to_thread.run_sync(
                    self._media.__exit__, None, None, None
                )

    async def _serve(self, media, size, scope, receive, send, *, cached=False):
        headers = {
            key: value
            for key, value in self.headers.items()
            if key != 'content-length'
        }
        headers.update({
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'private, no-store',
        })
        if self.media_type.startswith('image/'):
            headers['Cache-Control'] = 'private, max-age=120'
        request = Headers(scope=scope)
        head = scope['method'] == 'HEAD'
        # Without a validator, an If-Range request must get the full file.
        range_value = (
            '' if head or 'if-range' in request else request.get('range', '')
        )
        try:
            bounds = _byte_range(range_value, size)
        except ValueError:
            headers['Content-Range'] = f'bytes */{size}'
            await Response(status_code=416, headers=headers)(
                scope, receive, send
            )
            return

        start, end = bounds if bounds is not None else (0, size - 1)
        length = end - start + 1
        headers['Content-Length'] = str(length)
        if bounds is not None:
            headers['Content-Range'] = f'bytes {start}-{end}/{size}'
        if head:
            await Response(headers=headers, media_type=self.media_type)(
                scope, receive, send
            )
            return

        async def chunks():
            capture = (
                not cached
                and self.media_type.startswith('audio/')
                and start == 0
                and length == size
                and size <= nas_playback_cache.max_file_size
                and _CACHE_READS.acquire(blocking=False)
            )
            buffered = bytearray() if capture else None
            try:
                await to_thread.run_sync(media.seek, start)
                remaining = length
                chunk_size = _FIRST_CHUNK_SIZE
                while remaining:
                    data = await to_thread.run_sync(
                        media.read, min(remaining, chunk_size)
                    )
                    if not data:
                        raise OSError('NAS file ended during playback')
                    if buffered is not None:
                        buffered.extend(data)
                    yield data
                    remaining -= len(data)
                    chunk_size = _CHUNK_SIZE
                if buffered is not None:
                    nas_playback_cache.put(self._key, bytes(buffered))
            finally:
                if capture:
                    _CACHE_READS.release()

        await StreamingResponse(
            chunks(),
            status_code=206 if bounds is not None else 200,
            media_type=self.media_type,
            headers=headers,
        )(scope, receive, send)
