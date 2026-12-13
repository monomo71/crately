"""Import completed audio files from an administrator-selected SMB inbox."""

from __future__ import annotations

import shutil
from contextlib import suppress
from pathlib import Path, PurePosixPath
from stat import S_ISDIR, S_ISREG
from tempfile import TemporaryDirectory
from time import time

import smbclient

from downtify.downloads.downloader import _valid_imported_audio, embed_lyrics
from downtify.library.metadata import library_entry_for_file
from downtify.library.name_index import AUDIO_EXTENSIONS
from downtify.library.nas_ingest import publish_download
from downtify.library.storage_probe import candidate_from, smb_connection
from downtify.library.storage_publish import media_relative_path, smb_publisher
from downtify.player.smb_media import _open_media
from downtify.sources import providers
from downtify.tagging import cover_sources, lyrics
from downtify.tagging.cover_art import extract_cover_art

_MIN_AGE_SECONDS = 120
_MAX_FILES_PER_SCAN = 250


def inbox_location(candidate: dict, folder: str) -> dict:
    raw = folder.strip().replace('\\', '/')
    if not raw or any(part in {'', '.', '..'} for part in raw.split('/')):
        raise ValueError('Choose a subfolder on the SMB share')
    inbox = candidate_from({**candidate, 'folder': raw})
    path = PurePosixPath(inbox['folder'].casefold())
    library = PurePosixPath(candidate['folder'].casefold())
    if library.is_relative_to(path):
        raise ValueError('The upload folder cannot contain the library')
    return inbox


def _signature(info):
    return info.st_size, info.st_mtime_ns, info.st_ctime_ns, info.st_ino


def _audio_files(root, cache, report, visited):
    folders = [(root, PurePosixPath('.'))]
    while folders:
        unc, prefix = folders.pop()
        with smbclient.scandir(unc, connection_cache=cache) as entries:
            for entry in entries:
                if entry.is_dir(
                    follow_symlinks=False
                ) and not entry.name.startswith('.'):
                    visited.append(entry.path)
                    folders.append((entry.path, prefix / entry.name))
                elif entry.is_file(
                    follow_symlinks=False
                ) and not entry.name.startswith('.'):
                    relative = prefix / entry.name
                    if relative.suffix.lower().lstrip('.') in AUDIO_EXTENSIONS:
                        yield relative, entry.path
                    else:
                        report('ignored')


def import_inbox(
    catalog,
    candidate,
    password,
    settings,
    downloader,
    *,
    online,
    report,
    on_import,
):
    inbox = inbox_location(candidate, settings['folder'])
    with (
        smb_connection(inbox, password) as (root, cache),
        smb_publisher(candidate, password, samba_reads=True) as publisher,
    ):
        options = {'connection_cache': cache}
        # A symlink in the inbox path could make it alias the live library.
        share_root = root.removesuffix(
            '\\' + inbox['folder'].replace('/', '\\')
        )
        parent = share_root
        for part in inbox['folder'].split('/'):
            parent += '\\' + part
            if not S_ISDIR(
                smbclient.stat(
                    parent, follow_symlinks=False, **options
                ).st_mode
            ):
                raise ValueError('Upload path must be a regular directory')
        visited = []
        for index, (relative, source) in enumerate(
            _audio_files(root, cache, report, visited)
        ):
            if index >= _MAX_FILES_PER_SCAN:
                break
            try:
                info = smbclient.stat(source, follow_symlinks=False, **options)
                if not S_ISREG(info.st_mode):
                    report('ignored')
                    continue
                if (
                    info.st_size <= 0
                    or time() - info.st_mtime < _MIN_AGE_SECONDS
                ):
                    report('waiting')
                    continue
                stored, song = _import_one(
                    catalog,
                    candidate,
                    inbox,
                    password,
                    downloader,
                    relative,
                    source,
                    info,
                    options,
                    share_root,
                    publisher.publish,
                    online=online,
                )
            except Exception:
                report('failed', relative.as_posix())
            else:
                report('imported')
                on_import(song, stored)
        for folder in reversed(visited):
            with suppress(OSError):
                smbclient.rmdir(folder, **options)


def _import_one(
    catalog,
    candidate,
    inbox,
    password,
    downloader,
    relative,
    source,
    info,
    options,
    share_root,
    publish_file,
    *,
    online,
):
    with TemporaryDirectory(prefix='crately-inbox-') as name:
        work = Path(name)
        original = work / relative.name
        # The SMB handle denies writers while we read, publish and remove the source.
        with smbclient.open_file(source, 'rb', share_access='rd', **options):
            with _open_media(inbox, password, relative.as_posix()) as (
                remote,
                length,
            ):
                if length != info.st_size:
                    raise OSError('Upload changed before it could be read')
                remote.seek(0)
                with original.open('xb') as local:
                    shutil.copyfileobj(remote, local, length=1024 * 1024)
            if original.stat().st_size != length or not _valid_imported_audio(
                original
            ):
                raise ValueError('Upload is not completed readable audio')
            song = _song_for_import(original, online)
            stage = work / 'library'
            filename = _prepare_import(
                downloader, song, original, stage, candidate, inbox
            )
            target = stage / filename
            artwork = (
                _enrich_file(target, song, downloader) if online else None
            )
            current = smbclient.stat(source, follow_symlinks=False, **options)
            if not S_ISREG(current.st_mode) or _signature(info) != _signature(
                current
            ):
                raise OSError('Upload changed during import')
            tags = {
                'title': song['name'],
                'artist': song['artist'],
                'artists': song['artists'],
                'album': song['album_name'],
                'album_artist': song['album_artist'],
                'track_number': song.get('track_number') or 0,
            }
            stored = publish_download(
                catalog,
                candidate,
                password,
                stage,
                filename,
                tags=tags,
                artwork=artwork,
                publisher=publish_file,
            )
            current = smbclient.stat(source, follow_symlinks=False, **options)
            if not S_ISREG(current.st_mode) or _signature(info) != _signature(
                current
            ):
                raise OSError('Upload changed before cleanup')
            destination = '\\'.join(
                filter(
                    None,
                    [
                        share_root,
                        candidate['folder'].replace('/', '\\'),
                        filename.replace('/', '\\'),
                    ],
                )
            )
            remote_info = smbclient.stat(
                destination, follow_symlinks=False, **options
            )
            if (
                not S_ISREG(remote_info.st_mode)
                or remote_info.st_size != target.stat().st_size
            ):
                raise OSError(
                    'NAS destination is not the verified regular file'
                )
            if info.st_ino and remote_info.st_ino == info.st_ino:
                raise OSError('Upload and destination refer to the same file')
            smbclient.remove(source, **options)
            return stored, song


def _song_for_import(source, online):
    meta = library_entry_for_file(source.name, source)
    song = {**meta, 'name': meta['title'], 'album_name': meta['album']}
    if not song['name'] or not song['artists']:
        raise ValueError('The upload needs readable artist and title tags')
    if online and not song['album_name']:
        try:
            _, match = providers._find_youtube_music_match(song)
            song = providers.enrich_from_match(song, match)
        except Exception:
            pass
    return song


def _prepare_import(downloader, song, source, stage, candidate, inbox):
    _, prefix, base = downloader._expected_location(
        song, None, match_case=False
    )
    filename = media_relative_path(f'{prefix}{base}{source.suffix.lower()}')
    destination = (
        PurePosixPath(candidate['folder'].casefold())
        / filename.as_posix().casefold()
    )
    if destination.is_relative_to(PurePosixPath(inbox['folder'].casefold())):
        raise ValueError('The output template points inside the upload folder')
    target = stage / filename
    target.parent.mkdir(parents=True)
    source.rename(target)
    return filename.as_posix()


def _enrich_file(path, song, downloader):
    artwork = None
    cover, _ = extract_cover_art(path)
    if not cover and downloader.download_cover_art:
        try:
            found = cover_sources.best_cover(song, current=None)
            if found:
                data = found.data
                mime = (
                    'image/png'
                    if data.startswith(b'\\x89PNG')
                    else 'image/webp'
                    if data[8:12] == b'WEBP'
                    else 'image/jpeg'
                )
                artwork = data, mime
        except Exception:
            pass
    existing = lyrics.read_track_lyrics(path)
    if (
        not (existing['plain'] or existing['synced'])
        and downloader.lyrics_providers
    ):
        try:
            found = lyrics.fetch(
                song,
                downloader.lyrics_providers,
                downloader.lyrics_cache,
                synced_only=downloader.lyrics_synced_only,
            )
            if found:
                embed_lyrics(
                    path, found, embed_synced=downloader.lyrics_synced_only
                )
        except Exception:
            pass
    return artwork
