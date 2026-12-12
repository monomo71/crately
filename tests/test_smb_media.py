"""A NAS file supports HTTP playback and seeks without being cached locally."""

from contextlib import contextmanager
from io import BytesIO

import pytest
from starlette.applications import Starlette
from starlette.routing import Route
from starlette.testclient import TestClient

from downtify.player import smb_media

_DATA = b'0123456789'


@pytest.fixture
def playback(monkeypatch):
    opened = []
    monkeypatch.setattr(
        smb_media, 'nas_playback_cache', smb_media.NasPlaybackCache()
    )

    @contextmanager
    def media(candidate, password, relative):
        assert relative == 'Artist/Track.mp3'
        handle = BytesIO(_DATA)
        opened.append(handle)
        with handle:
            yield handle, len(_DATA)

    monkeypatch.setattr(smb_media, '_open_media', media)

    async def stream(_request):
        return smb_media.SmbMediaResponse(
            {}, '', 'Artist/Track.mp3', media_type='audio/mpeg'
        )

    app = Starlette(routes=[Route('/stream', stream)])
    return TestClient(app), opened


@pytest.mark.parametrize(
    ('request_range', 'expected_content', 'expected_range'),
    [
        ('bytes=2-5', b'2345', 'bytes 2-5/10'),
        ('bytes=7-', b'789', 'bytes 7-9/10'),
        ('bytes=-2', b'89', 'bytes 8-9/10'),
    ],
)
def test_nas_playback_supports_seeking(
    playback, request_range, expected_content, expected_range
):
    client, opened = playback
    response = client.get('/stream', headers={'Range': request_range})
    assert response.status_code == 206
    assert response.content == expected_content
    assert response.headers['Content-Range'] == expected_range
    assert response.headers['Content-Length'] == str(len(expected_content))
    assert opened[0].closed


def test_nas_playback_head_and_out_of_range(playback):
    client, opened = playback
    head = client.head('/stream')
    assert head.status_code == 200
    assert not head.content
    assert head.headers['Content-Length'] == '10'
    response = client.get('/stream', headers={'Range': 'bytes=10-'})
    assert response.status_code == 416
    assert response.headers['Content-Range'] == 'bytes */10'
    assert all(handle.closed for handle in opened)


def test_nas_playback_serves_full_file_without_validator(playback):
    client, opened = playback
    response = client.get(
        '/stream', headers={'Range': 'bytes=4-', 'If-Range': '"old-value"'}
    )
    assert response.status_code == 200
    assert response.content == _DATA
    assert response.headers['Accept-Ranges'] == 'bytes'
    assert opened[0].closed


def test_recent_nas_download_plays_and_seeks_without_opening_smb(
    playback, monkeypatch
):
    client, opened = playback
    cache = smb_media.NasPlaybackCache()
    monkeypatch.setattr(smb_media, 'nas_playback_cache', cache)
    cache.put(((), 'Artist/Track.mp3'), _DATA)

    response = client.get('/stream', headers={'Range': 'bytes=2-5'})
    assert response.status_code == 206
    assert response.content == b'2345'
    assert not opened


def test_playback_cache_evicts_old_bytes_and_expires(monkeypatch):
    now = 0
    monkeypatch.setattr(smb_media, 'monotonic', lambda: now)
    cache = smb_media.NasPlaybackCache()
    cache.max_bytes = 8
    cache.put('old', b'12345')
    cache.put('new', b'67890')
    assert cache.get('old') is None
    assert cache.get('new') == b'67890'
    now += cache.lifetime
    assert cache.get('new') is None


def test_complete_playback_warms_cache_for_next_seek(playback):
    client, opened = playback
    assert (
        client.get('/stream', headers={'Range': 'bytes=0-'}).content == _DATA
    )
    response = client.get('/stream', headers={'Range': 'bytes=3-5'})
    assert response.content == b'345'
    assert len(opened) == 1
