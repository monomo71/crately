"""HTTP playback over SMB with bounded reads and no on-disk media cache."""

from __future__ import annotations

import errno
import re
from contextlib import contextmanager
from os import SEEK_END

import smbclient
from anyio import CancelScope, to_thread
from starlette.datastructures import Headers
from starlette.responses import Response, StreamingResponse
from starlette.types import Receive, Scope, Send

from downtify.library.storage_probe import smb_connection
from downtify.library.storage_publish import media_relative_path

_CHUNK_SIZE = 256 * 1024
_SINGLE_RANGE = re.compile(r'bytes=(\d{0,20})-(\d{0,20})', re.IGNORECASE)


@contextmanager
def _open_media(candidate, password, relative):
    rel = media_relative_path(relative)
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

    async def __call__(
        self, scope: Scope, receive: Receive, send: Send
    ) -> None:
        try:
            media, size = await to_thread.run_sync(self._media.__enter__)
        except ValueError:
            await Response(status_code=404)(scope, receive, send)
            return
        except Exception as exc:
            code = 404 if getattr(exc, 'errno', None) == errno.ENOENT else 503
            await Response(status_code=code)(scope, receive, send)
            return

        try:
            await self._serve(media, size, scope, receive, send)
        finally:
            # Release the session on client disconnect as well as normal EOF.
            with CancelScope(shield=True):
                await to_thread.run_sync(
                    self._media.__exit__, None, None, None
                )

    async def _serve(self, media, size, scope, receive, send):
        headers = {
            key: value
            for key, value in self.headers.items()
            if key != 'content-length'
        }
        headers.update({
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'private, no-store',
        })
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
            await to_thread.run_sync(media.seek, start)
            remaining = length
            while remaining:
                data = await to_thread.run_sync(
                    media.read, min(remaining, _CHUNK_SIZE)
                )
                if not data:
                    raise OSError('NAS file ended during playback')
                yield data
                remaining -= len(data)

        await StreamingResponse(
            chunks(),
            status_code=206 if bounds is not None else 200,
            media_type=self.media_type,
            headers=headers,
        )(scope, receive, send)
