import pytest

from downtify.library.nas_catalog import NasCatalog


def test_catalog_recovers_publication_and_video_after_reopen(tmp_path):
    path = tmp_path / 'nas.db'
    store = NasCatalog(path)
    name = 'Artist/Album/Track.mp3'
    key = store.publish(name, {'title': 'Track', 'size': 12})
    assert key == 'nas/Artist/Album/Track.mp3'
    assert store.set_video(key, 'Artist/Album/Track-video.mp4')

    reopened = NasCatalog(path)
    assert reopened.entries() == [
        {'file': key, 'title': 'Track', 'size': 12},
    ]
    assert reopened.entry(name) is None
    assert reopened.entry(key) == reopened.entries()[0]
    assert reopened.video(key) == 'Artist/Album/Track-video.mp4'

    reopened.publish(name, {'title': 'Correct title', 'size': 12})
    assert len(reopened.entries()) == 1
    assert reopened.video(key) == 'Artist/Album/Track-video.mp4'


def test_catalog_does_not_retarget_existing_paths(tmp_path):
    store = NasCatalog(tmp_path / 'nas.db')
    store.bind_destination({
        'kind': 'smb',
        'server': 'nas.local',
        'share': 'Music',
    })
    store.bind_destination({
        'kind': 'smb',
        'share': 'Music',
        'server': 'nas.local',
    })
    with pytest.raises(ValueError, match='already bound'):
        store.bind_destination({
            'kind': 'smb',
            'server': 'other.local',
            'share': 'Music',
        })
    assert store.destination()['server'] == 'nas.local'
