"""Plan a move of managed local media without changing either storage location."""

from __future__ import annotations

import errno
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Event, Lock, Thread
from time import monotonic

import smbclient

from downtify.library.catalog import (
    LibraryContext,
    list_library_path_pairs,
    resolve_library_video,
)
from downtify.library.metadata import library_entry_for_file
from downtify.library.paths_cache import invalidate_library_paths_cache
from downtify.library.storage_probe import smb_connection
from downtify.library.storage_publish import (
    StorageConflict,
    media_relative_path,
    smb_publisher,
)
from downtify.tagging.cover_art import extract_cover_art
from downtify.tagging.lyrics import read_track_lyrics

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


def _local_original(root: Path, relative: str) -> Path | None:
    path = root / media_relative_path(relative)
    if (
        path.is_symlink()
        or path.resolve() != path
        or '.downtify-trash' in path.parts
    ):
        raise StorageConflict(relative)
    return path if path.is_file() else None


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

    def start(
        self, ctx, videos, candidate, password, *, switch=False, cleanup=False
    ) -> bool:
        with self._lock:
            if self._progress['status'] == 'running':
                return False
            self._started = monotonic()
            self._progress = {
                'status': 'running',
                **({'switched': 0} if switch else {}),
                **(
                    {'cleanup': True, 'removed': 0, 'removed_bytes': 0}
                    if cleanup
                    else {}
                ),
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
                args=(ctx, videos, candidate, password, switch, cleanup),
                daemon=True,
                name='crately-nas-migration',
            )
            worker.start()
        return True

    def _run(self, ctx, videos, candidate, password, switch, cleanup) -> None:
        try:
            if cleanup:
                self._cleanup(ctx, videos, candidate, password)
                return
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

    def _cleanup(self, ctx, videos, candidate, password):
        catalog = ctx.nas_catalog
        if catalog is None or catalog.destination() != candidate:
            raise OSError('NAS is not available')
        root = ctx.download_dir.resolve()
        tracks = catalog.migrated_tracks()
        switched = {key for key, _, _ in tracks}
        with self._lock:
            self._progress['total'] = len(tracks)
        try:
            with (
                smb_publisher(
                    candidate, password, samba_reads=True
                ) as publisher,
                TemporaryDirectory(prefix='crately-nas-cleanup-') as scratch,
            ):
                for key, audio, video in tracks:
                    if key in ctx.hidden_files:
                        continue
                    try:
                        self._cleanup_track(
                            ctx, root, key, audio, publisher, Path(scratch)
                        )
                        self._cleanup_video(
                            root, key, video, videos, switched, publisher
                        )
                    except StorageConflict:
                        self._issue(key, 'conflicts')
                    except OSError as exc:
                        self._issue(key, 'failed')
                        if exc.errno != errno.ENOENT:
                            break
        finally:
            invalidate_library_paths_cache(drop_entries=True)

    def _cleanup_video(self, root, key, video, videos, switched, publisher):
        if not video or videos.get(key) != video:
            return
        if any(
            linked == video and track not in switched
            for track, linked in videos.items()
        ):
            return
        if local_video := _local_original(root, video):
            self._verify_and_remove(publisher, local_video, video)

    def _cleanup_track(self, ctx, root, key, audio, publisher, scratch):
        source = _local_original(root, audio)
        if source is None or str(source) in ctx.hidden_resolved:
            return
        signature = _source_signature(source)
        publisher.verify_existing(source, audio)
        metadata = library_entry_for_file(key, source)
        metadata['_nas_lyrics'] = read_track_lyrics(source)
        cover, mime = extract_cover_art(source)
        if cover:
            cover_file = scratch / 'cover'
            cover_file.write_bytes(cover)
            cover_relative = (
                Path(audio).parent / f'.{source.name}.cover'
            ).as_posix()
            publisher.publish(cover_file, cover_relative)
            metadata['_nas_cover'] = [cover_relative, mime or 'image/jpeg']
        if _source_signature(source) != signature:
            raise StorageConflict(audio)
        ctx.nas_catalog.save_migrated_metadata(key, metadata)
        self._remove_original(source, signature)

    def _verify_and_remove(self, publisher, source, relative):
        signature = _source_signature(source)
        publisher.verify_existing(source, relative)
        self._remove_original(source, signature)

    def _remove_original(self, source, signature):
        if source.is_symlink() or _source_signature(source) != signature:
            raise StorageConflict(source.name)
        source.unlink()
        with self._lock:
            self._progress['removed'] += 1
            self._progress['removed_bytes'] += signature[2]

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
