"""Publish a staged file to its SMB destination without replacing a conflict."""

from __future__ import annotations

import errno
import hashlib
import shutil
import subprocess
from contextlib import contextmanager, suppress
from os import urandom
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory
from time import monotonic
from uuid import uuid4

import smbclient

from downtify.library.storage_probe import smb_connection

_CHUNK_SIZE = 1024 * 1024
# Sequential verification can read ahead. smbprotocol sizes each request
# within the server's negotiated maximum and the available SMB credits.
_READ_BUFFER_SIZE = 4 * _CHUNK_SIZE


def _ignore_progress(_phase: str, _bytes: int) -> None:
    pass


class StorageConflict(FileExistsError):
    """The destination already contains different bytes."""


def _fingerprint(stream, copy_to=None, *, phase='', progress=_ignore_progress):
    digest = hashlib.sha256()
    while data := stream.read(_CHUNK_SIZE):
        if copy_to is not None:
            copy_to.write(data)
        digest.update(data)
        if phase:
            progress(phase, len(data))
    return digest.digest()


def _open_verify_reader(path, options):
    return smbclient.open_file(
        path, 'rb', buffering=_READ_BUFFER_SIZE, **options
    )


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

    with smb_publisher(candidate, password, list_existing=False) as publisher:
        publisher.publish(source, relative)


@contextmanager
def smb_publisher(
    candidate, password, *, list_existing=True, samba_reads=False
):
    with smb_connection(candidate, password) as (root, cache):
        with _samba_client(candidate, password, enabled=samba_reads) as samba:
            yield SmbPublisher(
                root, cache, list_existing=list_existing, samba=samba
            )


class SmbPublisher:
    def __init__(self, root, cache, *, list_existing, samba=None):
        self.root = root
        self.list_existing = list_existing
        self.samba = samba
        self.options = {'connection_cache': cache}
        self.folders: dict[str, set[str]] = {}

    def _list(self, folder):
        if folder not in self.folders:
            smbclient.makedirs(folder, exist_ok=True, **self.options)
            self.folders[folder] = set()
            if self.list_existing:
                with smbclient.scandir(folder, **self.options) as entries:
                    self.folders[folder].update(
                        entry.name.casefold() for entry in entries
                    )
        return self.folders[folder]

    def _verify_digest(self, target, phase, progress):
        progress(phase, 0)
        if self.samba is not None:
            relative = target[len(self.root) + 1 :].replace('\\', '/')
            if (
                digest := self.samba.digest(relative, phase, progress)
            ) is not None:
                return digest
            progress(phase, 0)
        with _open_verify_reader(target, self.options) as remote:
            return _fingerprint(remote, phase=phase, progress=progress)

    def _matches(self, source, target, relative, progress):
        actual = self._verify_digest(target, 'compare', progress)
        with source.open('rb') as local:
            if actual != _fingerprint(local):
                raise StorageConflict(relative)

    def verify_existing(
        self, source: Path, relative: str, *, progress=_ignore_progress
    ) -> None:
        """Verify without modifying the NAS file, including when it is missing."""
        path = media_relative_path(relative)
        target = '\\'.join((self.root, *path.parts))
        self._matches(source, target, relative, progress)

    def publish(
        self, source: Path, relative: str, *, progress=_ignore_progress
    ) -> bool:
        """Return whether a file was uploaded. Existing identical files are read once."""

        rel = media_relative_path(relative)
        folder = '\\'.join((self.root, *rel.parts[:-1]))
        target = folder + '\\' + rel.name
        known = self._list(folder)
        name = rel.name.casefold()
        if name in known:
            try:
                self._matches(source, target, relative, progress)
                return False
            except OSError as exc:
                if exc.errno != errno.ENOENT:
                    raise
                known.discard(name)

        progress('upload', 0)
        temp = folder + '\\.crately-upload-' + uuid4().hex
        owned = False
        try:
            with source.open('rb') as local:
                with smbclient.open_file(temp, 'xb', **self.options) as remote:
                    owned = True
                    expected = _fingerprint(
                        local,
                        copy_to=remote,
                        phase='upload',
                        progress=progress,
                    )
            if self._verify_digest(temp, 'verify', progress) != expected:
                raise OSError('Uploaded file could not be verified')
            progress('publish', 0)
            try:
                smbclient.rename(temp, target, **self.options)
                owned = False
            except OSError as exc:
                if exc.errno != errno.EEXIST:
                    raise
                self._matches(source, target, relative, progress)
            known.add(name)
            return True
        finally:
            if owned:
                with suppress(OSError):
                    smbclient.remove(temp, **self.options)


@contextmanager
def _samba_client(candidate, password, *, enabled=True):
    executable = shutil.which('smbclient') if enabled else None
    if executable is None:
        yield None
        return
    username = candidate['username']
    domain, separator, account = username.partition('\\')
    if any(char in username + password for char in '\r\n\0'):
        yield None
        return
    with TemporaryDirectory(prefix='crately-smb-read-') as scratch:
        directory = Path(scratch)
        auth = directory / 'credentials'
        auth.touch(mode=0o600)
        lines = [
            f'username = {account if separator else username}',
            f'password = {password}',
        ]
        if separator:
            lines.append(f'domain = {domain}')
        auth.write_text('\n'.join(lines) + '\n', encoding='utf-8')
        yield SambaReader(executable, candidate, directory, auth)


class SambaReader:
    def __init__(self, executable, candidate, directory, auth):
        self.directory = directory
        self.folder = candidate['folder']
        self.arguments = [
            executable,
            f'//{candidate["server"]}/{candidate["share"]}',
            '-A',
            str(auth),
            '-E',
            '-d',
            '0',
            '--option=client min protocol=SMB2',
            '-t',
            '15',
        ]

    def command(self, relative, output):
        path = media_relative_path(relative)
        # smbclient parses -c itself. Use the Python reader for names that
        # could be interpreted as anything other than a single quoted token.
        if any(char in path.name for char in '";\r\n\t'):
            return None
        arguments = self.arguments.copy()
        folder = '\\'.join(
            filter(None, [self.folder.replace('/', '\\'), *path.parts[:-1]])
        )
        if folder:
            arguments.extend(['-D', folder])
        arguments.extend(['-c', f'get "{path.name}" {output}'])
        return arguments

    def digest(self, relative, phase, progress):
        arguments = self.command(relative, '-')
        if arguments is None:
            return None
        try:
            with subprocess.Popen(
                arguments,
                cwd=self.directory,
                stdin=subprocess.DEVNULL,
                stdout=subprocess.PIPE,
                stderr=subprocess.DEVNULL,
            ) as process:
                try:
                    digest = _fingerprint(
                        process.stdout, phase=phase, progress=progress
                    )
                    return digest if process.wait(timeout=15) == 0 else None
                finally:
                    if process.poll() is None:
                        process.kill()
        except (OSError, subprocess.SubprocessError):
            return None


def _measure_samba_read(candidate, password, filename, expected, size):
    with _samba_client(candidate, password) as samba:
        if samba is None:
            return None
        start = monotonic()
        result = subprocess.run(
            samba.command(filename, 'sample'),
            cwd=samba.directory,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=90,
            check=False,
        )
        seconds = monotonic() - start
        sample = samba.directory / 'sample'
        if (
            result.returncode
            or not sample.is_file()
            or sample.stat().st_size != size
        ):
            return None
        with sample.open('rb') as retrieved:
            if _fingerprint(retrieved) != expected:
                return None
        return round(size / max(seconds, 0.001))


def measure_smb(candidate: dict, password: str) -> dict:
    """Measure separate write and read-back rates using a disposable 16 MiB file."""

    chunk = urandom(_CHUNK_SIZE)
    repeats = 16
    expected = hashlib.sha256()
    for _ in range(repeats):
        expected.update(chunk)
    start = monotonic()
    with smb_connection(candidate, password) as (root, cache):
        connection_seconds = monotonic() - start
        filename = '.crately-speed-test-' + uuid4().hex
        path = root + '\\' + filename
        options = {'connection_cache': cache}
        created = False
        try:
            start = monotonic()
            with smbclient.open_file(path, 'xb', **options) as remote:
                created = True
                for _ in range(repeats):
                    remote.write(chunk)
            write_seconds = monotonic() - start
            start = monotonic()
            with _open_verify_reader(path, options) as remote:
                actual = _fingerprint(remote)
            read_seconds = monotonic() - start
            if actual != expected.digest():
                raise OSError('SMB speed test verification failed')
            try:
                samba_rate = _measure_samba_read(
                    candidate,
                    password,
                    filename,
                    expected.digest(),
                    len(chunk) * repeats,
                )
            except (OSError, subprocess.SubprocessError):
                samba_rate = None
        finally:
            if created:
                smbclient.remove(path, **options)
    return {
        'bytes': len(chunk) * repeats,
        'connect_ms': round(connection_seconds * 1000),
        'samba_read_bytes_per_second': samba_rate,
        'write_bytes_per_second': round(
            len(chunk) * repeats / max(write_seconds, 0.001)
        ),
        'read_bytes_per_second': round(
            len(chunk) * repeats / max(read_seconds, 0.001)
        ),
    }
