"""Check a proposed storage destination without switching the library."""

from __future__ import annotations

import json
import os
import re
import tempfile
from pathlib import Path
from uuid import uuid4

import smbclient

CONFIG_NAME = 'storage-candidate.json'
_MARKER_CONTENT = b'Crately storage test\n'


def candidate_from(payload):
    kind = payload.get('kind')
    if kind == 'folder':
        path = str(payload.get('path') or '').strip()
        if not Path(path).is_absolute() or '\0' in path:
            raise ValueError('invalid_folder')
        return {'kind': kind, 'path': path}
    if kind != 'smb':
        raise ValueError('invalid_kind')

    server = str(payload.get('server') or '').strip()
    if not re.fullmatch(r'[a-zA-Z0-9][a-zA-Z0-9.-]{0,252}', server):
        raise ValueError('invalid_server')
    share = str(payload.get('share') or '').strip()
    folder = str(payload.get('folder') or '').strip().replace('\\', '/')
    parts = [share, *folder.split('/')] if folder else [share]
    for part in parts:
        if part in {'', '.', '..'} or re.search(
            r'[\\/:*?"<>|\x00-\x1f]', part
        ):
            raise ValueError('invalid_share')
    username = str(payload.get('username') or '').strip()
    return {
        'kind': kind,
        'server': server,
        'share': share,
        'folder': folder,
        'username': username,
    }


def read_candidate(path: Path):
    try:
        # Keep the response limited to the public form fields.
        return candidate_from(json.loads(path.read_text(encoding='utf-8')))
    except (OSError, ValueError, AttributeError):
        return None


def save_candidate(path: Path, candidate):
    with tempfile.NamedTemporaryFile(
        mode='w',
        encoding='utf-8',
        dir=path.parent,
        delete=False,
    ) as handle:
        temp = Path(handle.name)
        try:
            json.dump(candidate, handle)
            handle.flush()
            os.replace(temp, path)
        finally:
            temp.unlink(missing_ok=True)


def _probe_files(folder, *, scan, open_file, rename, remove, join):
    marker = '.crately-storage-test-' + uuid4().hex
    source = join(folder, marker)
    moved = join(folder, marker + '.renamed')
    owned = None
    step = 'list'
    try:
        with scan(folder) as entries:
            next(entries, None)
        step = 'write'
        with open_file(source, 'xb') as handle:
            owned = source
            handle.write(_MARKER_CONTENT)
        step = 'read'
        with open_file(source, 'rb') as handle:
            if handle.read(len(_MARKER_CONTENT)) != _MARKER_CONTENT:
                return {'ok': False, 'code': step}
        step = 'rename'
        rename(source, moved)
        owned = moved
        step = 'delete'
        remove(moved)
        owned = None
        return {'ok': True}
    except Exception:
        return {'ok': False, 'code': step}
    finally:
        if owned is not None:
            try:
                remove(owned)
            except Exception:
                pass


def probe(candidate, password):
    if candidate['kind'] == 'folder':
        return _probe_files(
            candidate['path'],
            scan=os.scandir,
            open_file=open,
            rename=os.rename,
            remove=os.unlink,
            join=os.path.join,
        )

    server = candidate['server']
    cache = {}
    folder = '\\\\' + '\\'.join([
        server,
        candidate['share'],
        *candidate['folder'].split('/'),
    ]).rstrip('\\')
    try:
        smbclient.register_session(
            server,
            username=candidate['username'],
            password=password,
            connection_timeout=8,
            connection_cache=cache,
            auth_protocol='ntlm',
        )
        return _probe_files(
            folder,
            scan=lambda path: smbclient.scandir(path, connection_cache=cache),
            open_file=lambda path, mode: smbclient.open_file(
                path,
                mode,
                connection_cache=cache,
            ),
            rename=lambda source, dest: smbclient.rename(
                source,
                dest,
                connection_cache=cache,
            ),
            remove=lambda path: smbclient.remove(path, connection_cache=cache),
            join=lambda path, name: path + '\\' + name,
        )
    except Exception:
        return {'ok': False, 'code': 'connect'}
    finally:
        try:
            smbclient.reset_connection_cache(
                connection_cache=cache, fail_on_error=False
            )
        except Exception:
            pass
