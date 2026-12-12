"""Publish a staged file to its SMB destination without replacing a conflict."""

from __future__ import annotations

import errno
import hashlib
from contextlib import suppress
from pathlib import Path, PurePosixPath
from uuid import uuid4

import smbclient

from downtify.library.storage_probe import smb_connection

_CHUNK_SIZE = 1024 * 1024


class StorageConflict(FileExistsError):
    """The destination already contains different bytes."""


def _fingerprint(stream, copy_to=None):
    digest = hashlib.sha256()
    while data := stream.read(_CHUNK_SIZE):
        if copy_to is not None:
            copy_to.write(data)
        digest.update(data)
    return digest.digest()


def media_relative_path(relative: str) -> PurePosixPath:
    rel = PurePosixPath(relative)
    invalid = any(
        part == '..' or '\\' in part or ':' in part or '\0' in part
        for part in rel.parts
    )
    if not rel.parts or rel.is_absolute() or invalid:
        raise ValueError('Expected a safe library-relative filename')

    return rel


def publish_smb(candidate: dict, password: str, source: Path, relative: str):
    """Copy, verify and publish a file. The caller retains the staging file."""

    rel = media_relative_path(relative)

    with smb_connection(candidate, password) as (root, cache):
        folder = '\\'.join((root, *rel.parts[:-1]))
        target = folder + '\\' + rel.name
        kwargs = {'connection_cache': cache}
        smbclient.makedirs(folder, exist_ok=True, **kwargs)
        temp = folder + '\\.crately-upload-' + uuid4().hex
        owned = False
        try:
            with source.open('rb') as local:
                with smbclient.open_file(temp, 'xb', **kwargs) as remote:
                    owned = True
                    expected = _fingerprint(local, copy_to=remote)
            with smbclient.open_file(temp, 'rb', **kwargs) as remote:
                if _fingerprint(remote) != expected:
                    raise OSError('Uploaded file could not be verified')
            try:
                # The SMB rename operation refuses to replace an existing file.
                smbclient.rename(temp, target, **kwargs)
                owned = False
            except OSError as exc:
                if exc.errno != errno.EEXIST:
                    raise
                with smbclient.open_file(target, 'rb', **kwargs) as remote:
                    if _fingerprint(remote) != expected:
                        raise StorageConflict(relative) from exc
        finally:
            if owned:
                with suppress(OSError):
                    smbclient.remove(temp, **kwargs)
