from contextlib import contextmanager, nullcontext
from io import BytesIO
from types import SimpleNamespace
from unittest.mock import MagicMock, Mock

import pytest

from downtify.library import nas_inbox

_CANDIDATE = {
    'kind': 'smb',
    'server': 'nas',
    'share': 'Music',
    'folder': 'Library',
    'username': 'listener',
}


def test_upload_folder_cannot_contain_the_active_library():
    with pytest.raises(ValueError, match='cannot contain'):
        nas_inbox.inbox_location(
            {**_CANDIDATE, 'folder': 'Uploads/Library'}, 'uploads'
        )
    with pytest.raises(ValueError, match='subfolder'):
        nas_inbox.inbox_location(_CANDIDATE, '../Uploads')
    assert (
        nas_inbox.inbox_location(_CANDIDATE, 'Uploads/Albums')['folder']
        == 'Uploads/Albums'
    )


@pytest.mark.parametrize('transfer_fails', [False, True])
def test_inbox_organizes_audio_and_only_removes_after_publication(
    monkeypatch, transfer_fails
):
    inbox_root = r'\\nas\Music\Uploads'
    source = inbox_root + r'\original.mp3'
    fresh = inbox_root + r'\copying.mp3'
    destination = r'\\nas\Music\Library\Artist\Album\Artist - Song.mp3'
    original = b'fake audio'
    events = []
    audio = SimpleNamespace(
        st_mode=0o100644,
        st_size=len(original),
        st_ino=10,
        st_mtime=1,
        st_mtime_ns=1,
        st_ctime_ns=1,
    )
    target = SimpleNamespace(**{**vars(audio), 'st_ino': 11})

    @contextmanager
    def connect(*_):
        yield inbox_root, {}

    def member(path):
        return SimpleNamespace(
            path=path,
            name=path.rpartition('\\')[2],
            is_dir=lambda **_: False,
            is_file=lambda **_: True,
        )

    def stat(path, **_):
        if path == inbox_root:
            return SimpleNamespace(st_mode=0o040755)
        if path == source:
            return audio
        if path == fresh:
            return SimpleNamespace(**{**vars(audio), 'st_mtime': 999})
        assert path == destination
        return target

    def publish(_catalog, _candidate, _password, stage, relative, **options):
        assert relative == 'Artist/Album/Artist - Song.mp3'
        assert (stage / relative).read_bytes() == original
        assert options['tags']['track_number'] == 3
        assert options['tags']['album'] == 'Album'
        events.append('published')
        if transfer_fails:
            raise OSError('verification failed')
        return 'nas/' + relative

    monkeypatch.setattr(nas_inbox, 'time', lambda: 1000)
    monkeypatch.setattr(
        nas_inbox, 'smb_publisher', lambda *_, **__: nullcontext(Mock())
    )
    monkeypatch.setattr(nas_inbox, 'smb_connection', connect)
    monkeypatch.setattr(
        nas_inbox,
        '_open_media',
        lambda *_: nullcontext((BytesIO(original), len(original))),
    )
    monkeypatch.setattr(nas_inbox, '_valid_imported_audio', lambda _: True)
    monkeypatch.setattr(nas_inbox, 'publish_download', publish)
    monkeypatch.setattr(
        nas_inbox,
        'library_entry_for_file',
        lambda *_: {
            'title': 'Song',
            'artist': 'Artist',
            'artists': ['Artist'],
            'album': 'Album',
            'album_artist': 'Artist',
            'track_number': 3,
        },
    )
    client = MagicMock()
    monkeypatch.setattr(nas_inbox, 'smbclient', client)
    client.stat.side_effect = stat
    client.scandir.side_effect = lambda *_, **__: nullcontext([
        member(source),
        member(fresh),
    ])
    client.remove.side_effect = lambda *_args, **_kw: events.append('removed')
    downloader = Mock()
    downloader._expected_location.return_value = (
        None,
        'Artist/Album/',
        'Artist - Song',
    )
    report = Mock()
    after = Mock()
    nas_inbox.import_inbox(
        None,
        _CANDIDATE,
        '',
        {'folder': 'Uploads'},
        downloader,
        online=False,
        report=report,
        on_import=after,
    )
    report.assert_any_call('waiting')
    if transfer_fails:
        report.assert_any_call('failed', 'original.mp3')
        client.remove.assert_not_called()
        after.assert_not_called()
    else:
        assert events == ['published', 'removed']
        client.remove.assert_called_once_with(source, connection_cache={})
        after.assert_called_once()
