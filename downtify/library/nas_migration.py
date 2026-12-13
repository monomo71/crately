"""Plan a move of managed local media without changing either storage location."""

from __future__ import annotations

import errno
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Event, Lock, Thread
from time import monotonic

import smbclient

from downtify.library.catalog import (
    LibraryContext,
    list_library_path_pairs,
    resolve_library_video,
)
from downtify.library.storage_probe import smb_connection
from downtify.library.storage_publish import (
    StorageConflict,
    media_relative_path,
    smb_publisher,
)

_IMAGE_SUFFIXES = {'.jpg', '.jpeg', '.png', '.webp'}
_FOLDER_ART = {'cover', 'folder', 'front'}


def migration_files(
    ctx: LibraryContext, videos: dict[str, str]
) -> dict[str, tuple[Path, str]]:
    """Enumerate local audio, linked clips and adjacent artwork and lyrics."""

    root = ctx.download_dir.resolve()
    files: dict[str, tuple[Path, str]] = {}
    folders: dict[Path, set[str]] = {}

    def add(path: Path, kind: str) -> None:
        if path.is_symlink() or not path.is_file():
            return
        resolved = path.resolve()
        if (
            resolved.is_relative_to(root)
            and '.downtify-trash' not in resolved.parts
        ):
            relative = media_relative_path(
                resolved.relative_to(root).as_posix()
            )
            files.setdefault(relative.as_posix(), (resolved, kind))

    for track, physical in list_library_path_pairs(ctx):
        path = Path(physical)
        if track in ctx.hidden_files or physical in ctx.hidden_resolved:
            continue
        if not path.is_relative_to(root) or not path.is_file():
            continue
        add(path, 'audio')
        folders.setdefault(path.parent, set()).add(path.stem.casefold())
        if track in videos:
            video = resolve_library_video(videos[track], ctx)
            if video:
                add(video, 'video')

    for folder, stems in folders.items():
        for path in folder.iterdir():
            extension = path.suffix.lower()
            stem = path.stem.casefold()
            if (extension == '.lrc' and stem in stems) or (
                extension in _IMAGE_SUFFIXES
                and (stem in stems or stem in _FOLDER_ART)
            ):
                add(path, 'sidecar')

    return files


def preview_migration(
    ctx: LibraryContext, videos: dict[str, str], candidate: dict, password: str
) -> dict:
    files = migration_files(ctx, videos)
    counts = Counter(kind for _, kind in files.values())
    size = sum(path.stat().st_size for path, _ in files.values())
    return {
        'audio': counts['audio'],
        'video': counts['video'],
        'sidecars': counts['sidecar'],
        'bytes': size,
        'occupied': _occupied_paths(files, candidate, password)
        if files
        else 0,
        'nas_audio': len(ctx.nas_catalog.entries()) if ctx.nas_catalog else 0,
    }


def _occupied_paths(files, candidate, password) -> int:
    folders: dict[str, set[str]] = {}
    for relative in files:
        folder, _, name = relative.rpartition('/')
        folders.setdefault(folder, set()).add(name.casefold())
    occupied = 0
    with smb_connection(candidate, password) as (root, cache):
        for folder, wanted in folders.items():
            unc = '\\'.join((root, *folder.split('/'))) if folder else root
            try:
                with smbclient.scandir(unc, connection_cache=cache) as entries:
                    occupied += len(
                        wanted & {entry.name.casefold() for entry in entries}
                    )
            except OSError as exc:
                if exc.errno != errno.ENOENT:
                    raise
    return occupied


class MigrationCopy:
    """Track one verified copy pass. Repeating it safely verifies existing copies."""

    def __init__(self) -> None:
        self._lock = Lock()
        self._progress = {'status': 'idle'}

    def progress(self) -> dict:
        with self._lock:
            return dict(self._progress)

    def start(self, ctx, videos, candidate, password) -> bool:
        with self._lock:
            if self._progress['status'] == 'running':
                return False
            self._progress = {
                'status': 'running',
                'total': 0,
                'verified': 0,
                'verified_bytes': 0,
                'uploaded_bytes': 0,
                'seconds': 0,
                'conflicts': 0,
                'failed': 0,
                'issues': (),
            }
            worker = Thread(
                target=self._run,
                args=(ctx, videos, candidate, password),
                daemon=True,
                name='crately-nas-migration',
            )
            worker.start()
        return True

    def _run(self, ctx, videos, candidate, password) -> None:
        try:
            files = migration_files(ctx, videos)
            with self._lock:
                self._progress['total'] = len(files)
            if files:
                self._copy_files(files, candidate, password)
        except Exception:
            self._issue('', 'failed')
        finally:
            with self._lock:
                self._progress['status'] = 'done'

    def _copy_files(self, files, candidate, password):
        start = monotonic()
        stop = Event()
        items = list(files.items())
        workers = min(4, len(items))
        with ThreadPoolExecutor(max_workers=workers) as pool:
            jobs = [
                pool.submit(
                    self._copy_batch,
                    items[index::workers],
                    candidate,
                    password,
                    start,
                    stop,
                )
                for index in range(workers)
            ]
            for job in jobs:
                job.result()
        with self._lock:
            self._progress.pop('current', None)

    def _copy_batch(self, items, candidate, password, start, stop):
        try:
            with smb_publisher(candidate, password) as publisher:
                for relative, (source, _) in items:
                    if stop.is_set():
                        return
                    if not self._copy_file(relative, source, publisher, start):
                        stop.set()
                        return
        except Exception:
            stop.set()
            self._issue('', 'failed')

    def _copy_file(self, relative, source, publisher, start):
        with self._lock:
            self._progress['current'] = relative
        try:
            size = source.stat().st_size
            uploaded = publisher.publish(source, relative)
        except StorageConflict:
            self._issue(relative, 'conflicts')
        except Exception:
            self._issue(relative, 'failed')
            return False
        else:
            with self._lock:
                self._progress['verified'] += 1
                self._progress['verified_bytes'] += size
                if uploaded:
                    self._progress['uploaded_bytes'] += size
        finally:
            with self._lock:
                self._progress['seconds'] = round(monotonic() - start, 1)
        return True

    def _issue(self, relative: str, kind: str) -> None:
        with self._lock:
            self._progress[kind] += 1
            issues = self._progress['issues']
            if len(issues) < 20:
                self._progress['issues'] = (
                    *issues,
                    {'path': relative, 'kind': kind},
                )
