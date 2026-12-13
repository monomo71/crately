import errno
from contextlib import contextmanager, nullcontext
from types import SimpleNamespace

from downtify.library import nas_migration
from downtify.library.catalog import LibraryContext
from downtify.library.nas_catalog import NasCatalog


def test_preview_only_counts_managed_media_and_checks_occupied_paths(
    tmp_path, monkeypatch
):
    folder = tmp_path / 'downloads' / 'Album'
    folder.mkdir(parents=True)
    for name in (
        'Song.mp3',
        'Song.mp4',
        'Song.lrc',
        'cover.jpg',
        'private.txt',
    ):
        (folder / name).write_bytes(b'test')
    external = tmp_path / 'external.mp3'
    external.write_bytes(b'elsewhere')
    monkeypatch.setattr(
        nas_migration,
        'list_library_path_pairs',
        lambda _: [
            ('Album/Song.mp3', str(folder / 'Song.mp3')),
            ('ext/external.mp3', str(external)),
        ],
    )

    @contextmanager
    def connect(*_):
        yield r'\\nas\music', {}

    def scan(path, **_):
        assert path == r'\\nas\music\Album'
        return nullcontext([SimpleNamespace(name='SONG.MP3')])

    monkeypatch.setattr(nas_migration, 'smb_connection', connect)
    monkeypatch.setattr(nas_migration.smbclient, 'scandir', scan)
    ctx = LibraryContext(folder.parent)
    assert nas_migration.preview_migration(
        ctx, {'Album/Song.mp3': 'Album/Song.mp4'}, {}, ''
    ) == {
        'audio': 1,
        'video': 1,
        'sidecars': 2,
        'bytes': 16,
        'occupied': 1,
        'nas_audio': 0,
    }
    assert len(list(folder.iterdir())) == 5


def test_copy_pass_preserves_originals_and_reports_destination_conflicts(
    tmp_path, monkeypatch
):
    first = tmp_path / 'a.mp3'
    second = tmp_path / 'b.mp3'
    first.write_bytes(b'local one')
    second.write_bytes(b'local two')
    monkeypatch.setattr(
        nas_migration,
        'migration_files',
        lambda *_: {
            'a.mp3': (first, 'audio'),
            'b.mp3': (second, 'audio'),
        },
    )
    destination = {'b.mp3': b'different file'}

    def publish(source, relative, *, progress):
        progress('compare', 0)
        progress('compare', source.stat().st_size)
        data = source.read_bytes()
        if relative in destination and destination[relative] != data:
            raise nas_migration.StorageConflict(relative)
        uploaded = relative not in destination
        destination[relative] = data
        return uploaded

    monkeypatch.setattr(
        nas_migration,
        'smb_publisher',
        lambda *_, **__: nullcontext(SimpleNamespace(publish=publish)),
    )
    monkeypatch.setattr(nas_migration, 'monotonic', lambda: 0)
    real_thread = nas_migration.Thread
    workers = []

    def thread(**kwargs):
        worker = real_thread(**kwargs)
        workers.append(worker)
        return worker

    monkeypatch.setattr(nas_migration, 'Thread', thread)
    move = nas_migration.MigrationCopy()
    for uploaded_bytes in (9, 0):
        assert move.start(LibraryContext(tmp_path), {}, {}, '')
        workers[-1].join(timeout=2)
        assert not workers[-1].is_alive()
        assert move.progress() == {
            'status': 'done',
            'total': 2,
            'verified': 1,
            'verified_bytes': 9,
            'uploaded_bytes': uploaded_bytes,
            'seconds': 0,
            'conflicts': 1,
            'failed': 0,
            'issues': ({'path': 'b.mp3', 'kind': 'conflicts'},),
        }

    assert first.read_bytes() == destination['a.mp3']
    assert second.read_bytes() == b'local two'
    assert destination['b.mp3'] == b'different file'


def test_switch_only_commits_if_every_copy_is_verified(tmp_path, monkeypatch):
    source = tmp_path / 'Song.mp3'
    source.write_bytes(b'local audio')
    catalog = NasCatalog(tmp_path / 'nas.db')
    candidate = {'kind': 'smb'}
    catalog.set_active(candidate)
    ctx = LibraryContext(tmp_path, nas_catalog=catalog)
    monkeypatch.setattr(
        nas_migration,
        'list_library_path_pairs',
        lambda _: [
            (source.name, str(source)),
        ],
    )
    outcome = 'conflict'

    def publish(source, relative, *, progress):
        assert relative == source.name
        if outcome == 'conflict':
            raise nas_migration.StorageConflict(relative)
        return False

    monkeypatch.setattr(
        nas_migration,
        'smb_publisher',
        lambda *_, **__: nullcontext(SimpleNamespace(publish=publish)),
    )
    original_thread = nas_migration.Thread
    workers = []

    def thread(**kwargs):
        worker = original_thread(**kwargs)
        workers.append(worker)
        return worker

    monkeypatch.setattr(nas_migration, 'Thread', thread)
    move = nas_migration.MigrationCopy()
    assert move.start(ctx, {}, candidate, '', switch=True)
    workers[-1].join(timeout=2)
    assert move.progress()['conflicts'] == 1
    assert catalog.migrated_audio(source.name) is None

    outcome = 'verified'
    assert move.start(ctx, {}, candidate, '', switch=True)
    workers[-1].join(timeout=2)
    assert move.progress()['switched'] == 1
    assert (
        NasCatalog(tmp_path / 'nas.db').migrated_audio(source.name)
        == source.name
    )
    assert source.read_bytes() == b'local audio'


def test_cleanup_keeps_original_when_nas_copy_is_missing(
    tmp_path, monkeypatch
):
    source = tmp_path / 'Song.mp3'
    source.write_bytes(b'local audio')
    catalog = NasCatalog(tmp_path / 'nas.db')
    candidate = {'kind': 'smb'}
    catalog.set_active(candidate)
    catalog.switch_migrated([(source.name, source.name, None)])

    def verify(*_):
        raise FileNotFoundError(errno.ENOENT, 'NAS file is missing')

    monkeypatch.setattr(
        nas_migration,
        'smb_publisher',
        lambda *_, **__: nullcontext(SimpleNamespace(verify_existing=verify)),
    )
    job = nas_migration.MigrationCopy()
    job._progress.update(total=0, failed=0, issues=())
    job._cleanup(
        LibraryContext(tmp_path, nas_catalog=catalog), {}, candidate, ''
    )
    assert job.progress()['failed'] == 1
    assert source.read_bytes() == b'local audio'
    assert catalog.entry(source.name) is None
