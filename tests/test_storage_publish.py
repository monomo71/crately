"""A NAS upload may be retried without overwriting existing media."""

from contextlib import contextmanager, nullcontext
from io import BytesIO
from os import scandir as local_scandir
from pathlib import Path
from unittest.mock import Mock

import pytest
from smbprotocol.exceptions import SMBOSError
from smbprotocol.header import NtStatus

from downtify.library import storage_publish as storage


@pytest.fixture
def share(tmp_path, monkeypatch):
    folder = tmp_path / 'share'
    folder.mkdir()
    root = r'\\nas\Music'

    @contextmanager
    def connect(_candidate, _password):
        yield root, {}

    def local(path):
        assert path.startswith(root)
        return folder.joinpath(*path[len(root) :].lstrip('\\').split('\\'))

    def rename(source, dest, **_):
        if local(dest).exists():
            raise SMBOSError(NtStatus.STATUS_OBJECT_NAME_COLLISION, dest)
        local(source).rename(local(dest))

    monkeypatch.setattr(storage, 'smb_connection', connect)
    client = Mock()
    monkeypatch.setattr(storage, 'smbclient', client)
    client.makedirs.side_effect = lambda path, **_: local(path).mkdir(
        parents=True, exist_ok=True
    )
    client.scandir.side_effect = lambda path, **_: local_scandir(local(path))
    client.open_file.side_effect = lambda path, mode, **_: local(path).open(
        mode
    )
    client.rename.side_effect = rename
    client.remove.side_effect = lambda path, **_: local(path).unlink()
    return folder, client


def test_publish_is_verified_idempotent_and_preserves_a_conflict(
    tmp_path, share
):
    folder, _ = share
    source = tmp_path / 'staging'
    source.write_bytes(b'original')
    relative = 'Artist/Album/file.bin'
    storage.publish_smb({}, '', source, relative)
    storage.publish_smb({}, '', source, relative)

    source.write_bytes(b'different')
    with pytest.raises(storage.StorageConflict):
        storage.publish_smb({}, '', source, relative)
    target = folder / relative
    assert target.read_bytes() == b'original'
    assert list(target.parent.iterdir()) == [target]
    assert source.read_bytes() == b'different'


def test_publish_does_not_expose_a_failed_transfer(tmp_path, share):
    folder, client = share
    source = tmp_path / 'staging'
    source.write_bytes(b'original')
    client.rename.side_effect = OSError('NAS disconnected')

    with pytest.raises(OSError, match='disconnected'):
        storage.publish_smb({}, '', source, 'file.bin')
    assert list(folder.iterdir()) == []
    assert source.read_bytes() == b'original'


def test_batch_uses_one_connection_and_does_not_reupload_identical_files(
    tmp_path, share, monkeypatch
):
    folder, client = share
    source = tmp_path / 'staging'
    source.write_bytes(b'original')
    connection = Mock(wraps=storage.smb_connection)
    monkeypatch.setattr(storage, 'smb_connection', connection)

    with storage.smb_publisher({}, '') as publisher:
        assert publisher.publish(source, 'Album/a.mp3') is True
        assert publisher.publish(source, 'Album/b.mp3') is True
        assert publisher.publish(source, 'Album/a.mp3') is False

    connection.assert_called_once()
    client.scandir.assert_called_once()
    assert [call.args[1] for call in client.open_file.call_args_list].count(
        'xb'
    ) == 2
    assert (folder / 'Album' / 'a.mp3').read_bytes() == b'original'


def test_speed_test_reads_back_disposable_file(share, monkeypatch):
    monkeypatch.setattr(storage.shutil, 'which', lambda _: None)
    folder, client = share
    result = storage.measure_smb({}, '')
    assert result['bytes'] == 16 * 1024 * 1024
    assert result['read_bytes_per_second'] > 0
    assert client.open_file.call_args.kwargs['buffering'] == 4 * 1024 * 1024
    assert result['write_bytes_per_second'] > 0
    assert list(folder.iterdir()) == []


def test_publisher_reports_upload_readback_and_comparison(tmp_path, share):
    source = tmp_path / 'stage'
    source.write_bytes(b'1234')
    events = []

    def report(phase, size):
        events.append((phase, size))

    with storage.smb_publisher({}, '') as publisher:
        publisher.publish(source, 'test.mp3', progress=report)
        publisher.publish(source, 'test.mp3', progress=report)

    assert events == [
        ('upload', 0),
        ('upload', 4),
        ('verify', 0),
        ('verify', 4),
        ('publish', 0),
        ('compare', 0),
        ('compare', 4),
    ]


def test_samba_benchmark_uses_private_credentials_and_validates_bytes(
    monkeypatch,
):
    sample = b'test data'
    monkeypatch.setattr(
        storage.shutil, 'which', lambda _: '/usr/bin/smbclient'
    )
    directories = []

    def run(arguments, *, cwd, **_):
        directories.append(cwd)
        assert arguments[1] == '//nas/Music'
        assert arguments[arguments.index('-D') + 1] == r'Folder\Album'
        assert 'test-password' not in ' '.join(arguments)
        auth = Path(arguments[arguments.index('-A') + 1])
        assert auth.stat().st_mode & 0o777 == 0o600
        assert 'password = test-password' in auth.read_text(encoding='utf-8')
        (cwd / 'sample').write_bytes(sample)
        return Mock(returncode=0)

    monkeypatch.setattr(storage.subprocess, 'run', run)
    config = {
        'server': 'nas',
        'share': 'Music',
        'folder': 'Folder/Album',
        'username': 'listener',
    }
    assert (
        storage._measure_samba_read(
            config,
            'test-password',
            '.crately-speed-test-demo',
            storage.hashlib.sha256(sample).digest(),
            len(sample),
        )
        > 0
    )
    assert not directories[0].exists()


@pytest.mark.parametrize('bad_digest', [False, True])
def test_migration_verifies_samba_stream_before_rename(
    tmp_path, share, monkeypatch, bad_digest
):
    folder, client = share
    source = tmp_path / 'stage'
    source.write_bytes(b'local audio')
    monkeypatch.setattr(
        storage.shutil, 'which', lambda _: '/usr/bin/smbclient'
    )

    def popen(arguments, **_):
        assert arguments[arguments.index('-D') + 1] == 'Album'
        assert arguments[-1].startswith('get ".crately-upload-')
        assert arguments[-1].endswith('" -')
        process = Mock()
        process.stdout = BytesIO(
            b'corrupted' if bad_digest else b'local audio'
        )
        process.wait.return_value = 0
        process.poll.return_value = 0
        return nullcontext(process)

    monkeypatch.setattr(storage.subprocess, 'Popen', popen)
    candidate = {
        'server': 'nas',
        'share': 'Music',
        'folder': '',
        'username': 'listener',
    }
    with storage.smb_publisher(
        candidate, 'test-password', samba_reads=True
    ) as publisher:
        if bad_digest:
            with pytest.raises(OSError, match='verified'):
                publisher.publish(source, 'Album/Song.mp3')
        else:
            assert publisher.publish(source, 'Album/Song.mp3')

    assert (folder / 'Album' / 'Song.mp3').exists() is not bad_digest
    assert [call.args[1] for call in client.open_file.call_args_list] == ['xb']
    assert not list((folder / 'Album').glob('.crately-upload-*'))
