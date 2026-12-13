"""Commit a finished, isolated download to the NAS-backed library."""

from __future__ import annotations

import hashlib
import json
import shutil
from copy import copy
from functools import partial
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Lock

from downtify.downloads import music_video
from downtify.library import storage_probe
from downtify.library.metadata import library_entry_for_file
from downtify.library.nas_catalog import NAS_PREFIX, NasCatalog
from downtify.library.storage_publish import media_relative_path, publish_smb
from downtify.player.smb_media import nas_playback_cache
from downtify.tagging.cover_art import extract_cover_art
from downtify.tagging.lyrics import read_track_lyrics

_SIDECAR_EXTENSIONS = {'.lrc', '.jpg', '.jpeg', '.png', '.webp'}


def publish_download(
    catalog: NasCatalog,
    candidate: dict,
    password: str,
    staging: Path,
    filename: str,
    video_id: str = '',
    *,
    tags: dict | None = None,
    artwork: tuple[bytes, str] | None = None,
    publisher=None,
) -> str:
    """Verify all files before registering the download. Cleanup is the caller's."""

    relative = media_relative_path(filename)
    root = staging.resolve()
    source = (root / relative).resolve()
    if not source.is_relative_to(root) or not source.is_file():
        raise ValueError('Download did not produce an audio file in staging')

    catalog.bind_destination(candidate)
    write = publisher or partial(publish_smb, candidate, password)
    metadata = library_entry_for_file(NAS_PREFIX + relative.as_posix(), source)
    if tags:
        metadata.update(tags)
    if video_id:
        metadata['_nas_video_id'] = video_id
    metadata['_nas_lyrics'] = read_track_lyrics(source)
    cover, mime = artwork or extract_cover_art(source)
    if artwork:
        metadata['has_cover'] = True
    if cover:
        cover_path = source.with_name(f'.{source.name}.cover')
        cover_path.write_bytes(cover)
        cover_relative = cover_path.relative_to(root).as_posix()
        write(cover_path, cover_relative)
        metadata['_nas_cover'] = [cover_relative, mime or 'image/jpeg']
    for sidecar in source.parent.iterdir():
        if sidecar.suffix.lower() not in _SIDECAR_EXTENSIONS:
            continue
        if sidecar.is_symlink() or not sidecar.is_file():
            continue
        write(sidecar, sidecar.relative_to(root).as_posix())
    write(source, relative.as_posix())
    stored = catalog.publish(relative.as_posix(), metadata)
    if cover:
        nas_playback_cache.put(
            (tuple(sorted(candidate.items())), cover_relative), cover
        )
    if metadata.get('size', 0) <= nas_playback_cache.max_file_size:
        try:
            with source.open('rb') as audio:
                cached = audio.read(nas_playback_cache.max_file_size + 1)
            nas_playback_cache.put(
                (tuple(sorted(candidate.items())), relative.as_posix()), cached
            )
        except OSError:
            pass
    return stored


class NasDownloadDestination:
    def __init__(self, catalog, config_path, on_publish):
        self.catalog = catalog
        self.config_path = config_path
        self.on_publish = on_publish
        self.locks = [Lock() for _ in range(64)]

    def __call__(self, downloader, song, progress, subdir):
        candidate = self.catalog.active_destination()
        if candidate is None:
            return downloader._download_with_policy(song, progress, subdir)
        worker = copy(downloader)

        identity = json.dumps(
            [candidate, song, subdir], sort_keys=True, default=str
        )
        digest = hashlib.sha256(identity.encode()).hexdigest()
        work = self.config_path.parent / 'nas-staging' / digest
        with self.locks[int(digest[:2], 16) % len(self.locks)]:
            return self._publish(
                worker, candidate, work, song, progress, subdir
            )

    def _publish(self, worker, candidate, work, song, progress, subdir):
        password = storage_probe.read_password(self.config_path, candidate)
        staging = work / 'files'
        completed = work / 'completed.json'
        if completed.is_file():
            filename = json.loads(completed.read_text())
        else:
            staging.mkdir(parents=True, exist_ok=True)
            worker.download_dir = staging
            worker.slskd_settings = {
                **worker.slskd_settings,
                'output_dir': str(staging),
                'leave_in_place': False,
            }
            worker.on_downloaded = None
            worker.on_outcome = None
            worker.download_sources = None
            filename = worker._download_with_policy(song, progress, subdir)
            if not filename:
                raise RuntimeError('No downloaded audio to publish')
            marker = completed.with_suffix('.tmp')
            marker.write_text(json.dumps(filename))
            marker.replace(completed)

        stored = publish_download(
            self.catalog,
            candidate,
            password,
            staging,
            filename,
            str(song.get('_music_video_id') or ''),
        )
        self.on_publish(song, stored)
        shutil.rmtree(work)
        return stored


def publish_video(catalog, config_path, stored, song, downloader, settings):
    entry = catalog.entry(stored)
    candidate = catalog.destination()
    if not entry or not candidate:
        return None
    existing = catalog.video(stored)
    if existing:
        return existing
    relative = media_relative_path(stored.removeprefix(NAS_PREFIX))
    password = storage_probe.read_password(config_path, candidate)
    metadata = {
        **entry,
        'name': entry['title'],
        'album_name': entry['album'],
        '_music_video_id': entry.get('_nas_video_id', ''),
        **(song or {}),
    }
    with TemporaryDirectory(prefix='crately-nas-video-') as tmp:
        root = Path(tmp)
        video = music_video.fetch_for_track(
            song=metadata,
            stored=stored,
            full=root / relative.name,
            downloader=downloader,
            store=music_video.MusicVideos(root / 'video.db'),
            settings=settings,
            stored_of=lambda path: path.name,
        )
        if video:
            target = (relative.parent / video).as_posix()
            publish_smb(candidate, password, root / video, target)
            catalog.set_video(stored, target)
            return target
    return None
