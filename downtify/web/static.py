"""Static files: the SPA build, the library audio mount and the
library file lookup they share."""

from __future__ import annotations

import mimetypes
from pathlib import Path
from typing import Any, Optional

from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from starlette.concurrency import run_in_threadpool
from starlette.exceptions import HTTPException as StaticHTTPException

from downtify.core import paths
from downtify.library import storage_probe
from downtify.library.catalog import (
    resolve_library_file,
)
from downtify.library.nas_catalog import NAS_PREFIX
from downtify.player.smb_media import SmbMediaResponse
from downtify.services import state as app_state
from downtify.upgrade.deemix import alias_file

#: ``Cache-Control`` for the hashed files under ``assets/``.
IMMUTABLE_ASSET = 'public, max-age=31536000, immutable'


def nas_media_response(
    stored: str, *, media_type: str, video: bool = False, cover: bool = False
) -> SmbMediaResponse | None:
    """Build a stream for registered NAS media after caller authorization."""
    state = app_state.state
    catalog = state.nas_catalog
    if catalog is None or state.settings_path is None:
        return None
    if stored in app_state.library_context().hidden_files:
        return None
    if video:
        relative = catalog.video(stored)
    elif cover or stored.startswith(NAS_PREFIX):
        entry = catalog.entry(stored)
        if entry is None:
            return None
        if cover:
            image = entry.get('_nas_cover')
            if not image:
                return None
            relative, media_type = image
        else:
            relative = stored.removeprefix(NAS_PREFIX)
    else:
        relative = catalog.migrated_audio(stored)
    if relative is None:
        return None
    candidate = catalog.destination()
    if candidate is None:
        return None
    config_path = state.settings_path.with_name(storage_probe.CONFIG_NAME)
    password = storage_probe.read_password(config_path, candidate)
    response = SmbMediaResponse(
        candidate, password, relative, media_type=media_type
    )
    response.headers['X-Crately-Storage'] = 'nas'
    return response


def read_library_file(stored: str) -> Optional[Path]:
    ctx = app_state.library_context()
    full = resolve_library_file(stored, ctx)
    if full is None and app_state.state.audio_replacements is not None:
        full = alias_file(stored, app_state.state.audio_replacements, ctx)
    if full is not None and (
        '.downtify-trash' in full.resolve().parts
        or str(full.resolve()) in ctx.hidden_resolved
    ):
        return None
    return full


class LibraryAudioFiles(StaticFiles):
    """Old playback URLs survive a verified audio replacement."""

    async def get_response(self, path: str, scope: dict) -> Any:
        ctx = app_state.library_context()
        candidate = (paths.DOWNLOAD_DIR / path).resolve()
        if (
            '.downtify-trash' in candidate.parts
            or path in ctx.hidden_files
            or str(candidate) in ctx.hidden_resolved
        ):
            raise StaticHTTPException(status_code=404)
        if scope['method'] in {'GET', 'HEAD'}:
            remote = await run_in_threadpool(
                nas_media_response,
                path,
                media_type=mimetypes.guess_type(path)[0]
                or 'application/octet-stream',
            )
            if remote is not None:
                return remote
        try:
            return await super().get_response(path, scope)
        except StaticHTTPException as exc:
            if exc.status_code != 404 or scope['method'] not in {
                'GET',
                'HEAD',
            }:
                raise
            full = read_library_file(path)
            if full is None:
                raise
            return FileResponse(full)


class SPAStaticFiles(StaticFiles):
    """Serve ``index.html`` for unknown paths so SPA routing works.

    Vite puts a content hash in the name of everything under ``assets/``, so
    the browser may keep those for good. ``index.html`` names the current
    ones, so it is checked on every load: that is what lets an upgrade reach
    the browser without a forced reload.
    """

    async def get_response(self, path: str, scope):
        try:
            response = await super().get_response(path, scope)
        except Exception:
            response = await super().get_response('index.html', scope)
        else:
            if path.startswith('assets/'):
                response.headers['Cache-Control'] = IMMUTABLE_ASSET
                return response
        if response.headers.get('content-type', '').startswith('text/html'):
            response.headers['Cache-Control'] = 'no-cache'
        return response


def fix_mime_types() -> None:
    mimetypes.add_type('application/javascript', '.js')
    mimetypes.add_type('application/javascript', '.mjs')
    mimetypes.add_type('text/css', '.css')
