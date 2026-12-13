"""Saved inbox settings and one background import scan at a time."""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import Lock
from time import time
from typing import Any

from loguru import logger

from downtify.downloads import music_video
from downtify.library import library_only, storage_probe
from downtify.library.nas_inbox import import_inbox, inbox_location
from downtify.services import downloads as download_service
from downtify.services import state as app_state
from downtify.services.state import state

_CONFIG = 'nas-inbox.json'
_lock = Lock()
_status: dict[str, Any] = {'status': 'idle'}


def _config_path() -> Path:
    return state.settings_path.with_name(_CONFIG)


def config() -> dict:
    try:
        data = json.loads(_config_path().read_text(encoding='utf-8'))
    except (OSError, ValueError):
        data = {}
    if not isinstance(data, dict):
        data = {}
    return {
        'folder': data.get('folder', ''),
        'interval_minutes': data.get('interval_minutes', 0),
        'videos': data.get('videos', False),
    }


def save(payload: dict) -> dict:
    folder = str(payload.get('folder') or '').strip()
    interval = int(payload.get('interval_minutes') or 0)
    if interval < 0 or interval > 10_080:
        raise ValueError('Choose an interval of zero to 10080 minutes')
    if folder:
        candidate = state.nas_catalog.active_destination()
        if not candidate:
            raise ValueError('Activate NAS storage first')
        folder = inbox_location(candidate, folder)['folder']
    settings = {
        'folder': folder,
        'interval_minutes': interval,
        'videos': payload.get('videos') is True,
    }
    with NamedTemporaryFile(
        dir=_config_path().parent,
        mode='w',
        encoding='utf-8',
        delete=False,
    ) as handle:
        temp = Path(handle.name)
        try:
            json.dump(settings, handle)
            handle.flush()
            temp.replace(_config_path())
        finally:
            temp.unlink(missing_ok=True)
    return settings


def status() -> dict:
    with _lock:
        return {**_status, 'issues': list(_status.get('issues', []))}


def _report(kind, path=None):
    with _lock:
        _status[kind] += 1
        if path and len(_status['issues']) < 20:
            _status['issues'].append(path)


def start_scan(settings: dict) -> dict:
    candidate = state.nas_catalog.active_destination()
    if not candidate or not settings.get('folder'):
        raise ValueError('Configure an upload folder on the active NAS first')
    inbox_location(candidate, settings['folder'])
    with _lock:
        if _status['status'] != 'running':
            _status.update(
                status='running',
                started=time(),
                imported=0,
                waiting=0,
                ignored=0,
                failed=0,
                issues=[],
                error=False,
            )
            app_state.spawn_task(
                _scan(candidate, settings), name='nas-inbox-import'
            )
    return status()


async def _scan(candidate, settings):
    def run():
        storage_path = state.settings_path.with_name(storage_probe.CONFIG_NAME)
        online = not library_only.enabled(state.settings)

        def imported(song, stored):
            download_service.invalidate_library_paths_cache(drop_entries=True)
            if online:
                download_service.enrich_artist_after_download(song, stored)
                if settings['videos']:
                    music_video.executor().submit(
                        download_service._fetch_music_video, song, stored
                    )

        import_inbox(
            state.nas_catalog,
            candidate,
            storage_probe.read_password(storage_path, candidate),
            settings,
            state.downloader,
            online=online,
            report=_report,
            on_import=imported,
        )

    try:
        await asyncio.to_thread(run)
    except Exception as exc:
        logger.warning('NAS inbox scan failed ({})', type(exc).__name__)
        with _lock:
            _status['error'] = True
    finally:
        with _lock:
            _status['status'] = 'done'
            _status['finished'] = time()


async def watch() -> None:
    while True:
        await asyncio.sleep(15)
        settings = config()
        interval = settings['interval_minutes']
        last = status().get('started', 0)
        if settings['folder'] and interval and time() >= last + interval * 60:
            try:
                start_scan(settings)
            except ValueError:
                continue
