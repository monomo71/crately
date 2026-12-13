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
    ctx: LibraryContext,
    videos: dict[str, str],
    *,
    tracks: list[tuple[str, str, str | None]] | None = None,
) -> dict[str, tuple[Path, str]]:
    """Enumerate local audio, linked clips and adjacent artwork and lyrics."""

    root = ctx.download_dir.resolve()
    files: dict[str, tuple[Path, str]] = {}
    folders: dict[Path, set[str]] = {}

    def add(path: Path, kind: str) -> str | None:
        if path.is_symlink() or not path.is_file():
            return None
        resolved = path.resolve()
        if (
            resolved.is_relative_to(root)
            and '.downtify-trash' not in resolved.parts
        ):
            relative = media_relative_path(
                resolved.relative_to(root).as_posix()
            )
            name = relative.as_posix()
            files.setdefault(name, (resolved, kind))
            return name
        return None

    for track, physical in list_library_path_pairs(ctx):
        path = Path(physical)
        if track in ctx.hidden_files or physical in ctx.hidden_resolved:
            continue
        if not path.is_relative_to(root) or not path.is_file():
            continue
        audio = add(path, 'audio')
        if audio is None:
            continue
        folders.setdefault(path.parent, set()).add(path.stem.casefold())
        video_relative = None
        if track in videos:
            video = resolve_library_video(videos[track], ctx)
            if video:
                video_relative = add(video, 'video')
        if tracks is not None:
            tracks.append((track, audio, video_relative))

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


def _source_signature(path: Path):
    info = path.stat()
    return (
        info.st_dev,
        info.st_ino,
        info.st_size,
        info.st_mtime_ns,
        info.st_ctime_ns,
    )


class MigrationCopy:
    """Track one verified copy pass. Repeating it safely verifies existing copies."""

    def __init__(self) -> None:
        self._lock = Lock()
        self._progress = {'status': 'idle'}
        self._active: dict[str, dict] = {}
        self._started = 0.0

    def progress(self) -> dict:
        with self._lock:
            progress = dict(self._progress)
            if progress['status'] == 'running':
                progress['active'] = [
                    dict(item) for item in self._active.values()
                ]
                progress['seconds'] = round(monotonic() - self._started, 1)
            return progress

    def start(self, ctx, videos, candidate, password, *, switch=False) -> bool:
        with self._lock:
            if self._progress['status'] == 'running':
                return False
            self._started = monotonic()
            self._progress = {
                'status': 'running',
                **({'switched': 0} if switch else {}),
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
                args=(ctx, videos, candidate, password, switch),
                daemon=True,
                name='crately-nas-migration',
            )
            worker.start()
        return True

    def _run(self, ctx, videos, candidate, password, switch) -> None:
        try:
            tracks = []
            files = (
                migration_files(ctx, videos, tracks=tracks)
                if switch
                else migration_files(ctx, videos)
            )
            signatures = (
                {
                    name: _source_signature(path)
                    for name, (path, _) in files.items()
                }
                if switch
                else {}
            )
            with self._lock:
                self._progress['total'] = len(files)
            if files:
                self._copy_files(files, candidate, password)
            result = self.progress()
            if (
                switch
                and tracks
                and result['verified'] == len(files)
                and not result['failed']
            ):
                self._switch_verified(
                    ctx, tracks, files, signatures, candidate
                )
        except Exception:
            self._issue('', 'failed')
        finally:
            with self._lock:
                self._progress['seconds'] = round(
                    monotonic() - self._started, 1
                )
                self._progress['status'] = 'done'

    def _switch_verified(self, ctx, tracks, files, signatures, candidate):
        for name, (source, _) in files.items():
            if _source_signature(source) != signatures[name]:
                self._issue(name, 'failed')
                return
        if (
            ctx.nas_catalog is None
            or ctx.nas_catalog.destination() != candidate
        ):
            self._issue('', 'failed')
            return
        ctx.nas_catalog.switch_migrated(tracks)
        with self._lock:
            self._progress['switched'] = len(tracks)

    def _copy_files(self, files, candidate, password):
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
                    stop,
                )
                for index in range(workers)
            ]
            for job in jobs:
                job.result()

    def _copy_batch(self, items, candidate, password, stop):
        try:
            with smb_publisher(
                candidate, password, samba_reads=True
            ) as publisher:
                for relative, (source, _) in items:
                    if stop.is_set():
                        return
                    if not self._copy_file(relative, source, publisher):
                        stop.set()
                        return
        except Exception:
            stop.set()
            self._issue('', 'failed')

    def _copy_file(self, relative, source, publisher):
        def progress(phase, bytes_processed):
            with self._lock:
                item = self._active[relative]
                if item['phase'] != phase or bytes_processed == 0:
                    item.update(phase=phase, bytes=0)
                item['bytes'] += bytes_processed

        try:
            size = source.stat().st_size
            with self._lock:
                self._active[relative] = {
                    'path': relative,
                    'phase': 'prepare',
                    'bytes': 0,
                    'size': size,
                }
            uploaded = publisher.publish(source, relative, progress=progress)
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
                self._active.pop(relative, None)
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
