from contextlib import contextmanager
from io import BytesIO
from pathlib import PurePosixPath

from downtify.player import smb_media
from downtify.player.samba_media import _samba_url

_CANDIDATE = {
    'server': 'nas.local',
    'share': 'Music',
    'folder': 'My albums',
    'username': 'demo',
}


def test_native_reader_accepts_filenames_with_spaces_and_reserved_url_characters():
    url = _samba_url(_CANDIDATE, PurePosixPath('Beyoncé/R&B #1.mp3'))
    assert (
        url
        == b'smb://nas.local/Music/My%20albums/Beyonc%C3%A9/R%26B%20%231.mp3'
    )


def test_playback_uses_seekable_native_handle(monkeypatch):
    closed = []

    @contextmanager
    def native(candidate, password, path):
        assert candidate == _CANDIDATE
        assert password == 'synthetic'
        assert path == PurePosixPath('Artist/Clip.mp4')
        with BytesIO(b'0123456789') as stream:
            yield stream, 10
        closed.append(stream.closed)

    def unexpected(*_):
        raise AssertionError('Python SMB should only run on fallback')

    monkeypatch.setattr(smb_media, 'open_samba_media', native)
    monkeypatch.setattr(smb_media, 'smb_connection', unexpected)
    with smb_media._open_media(_CANDIDATE, 'synthetic', 'Artist/Clip.mp4') as (
        stream,
        size,
    ):
        assert size == 10
        stream.seek(3)
        assert stream.read(4) == b'3456'
    assert closed == [True]


def test_playback_falls_back_if_native_reader_cannot_open(monkeypatch):
    @contextmanager
    def python_connection(*_):
        yield r'\\nas\Music', {}

    def unavailable(*_):
        raise OSError('native reader unavailable')

    monkeypatch.setattr(smb_media, 'open_samba_media', unavailable)
    monkeypatch.setattr(smb_media, 'smb_connection', python_connection)
    monkeypatch.setattr(
        smb_media.smbclient, 'open_file', lambda *_, **__: BytesIO(b'test')
    )
    with smb_media._open_media(_CANDIDATE, '', 'file.mp3') as (stream, size):
        assert size == 4
        stream.seek(0)
        assert stream.read(4) == b'test'
