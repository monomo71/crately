from pathlib import Path

import pytest

from downtify.library import nas_ingest
from downtify.library.nas_catalog import NasCatalog


class Downloader:
    slskd_settings = {'leave_in_place': True}
    download_count = 0

    def _download_with_policy(self, song, progress, subdir):
        Downloader.download_count += 1
        path = self.download_dir / 'Album' / 'Track.mp3'
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(b'test audio')
        return 'Album/Track.mp3'


def test_nas_retry_preserves_stage_then_removes_it(tmp_path, monkeypatch):
    catalog = NasCatalog(tmp_path / 'nas.db')
    candidate = {'kind': 'smb', 'server': 'nas', 'share': 'Music'}
    local = tmp_path / 'downloads'
    downloader = Downloader()
    downloader.download_dir = local
    monkeypatch.setattr(Downloader, 'download_count', 0)
    monkeypatch.setattr(
        nas_ingest, 'extract_cover_art', lambda _: (None, None)
    )
    monkeypatch.setattr(nas_ingest, 'read_track_lyrics', lambda _: {})
    remote = {}

    def upload(config, password, source, relative):
        assert config == candidate
        if not remote:
            remote['retry'] = True
            raise OSError('NAS offline')
        remote[relative] = source.read_bytes()

    monkeypatch.setattr(nas_ingest, 'publish_smb', upload)
    destination = nas_ingest.NasDownloadDestination(
        catalog, tmp_path / 'settings.json', lambda *_: None
    )
    song = {'name': 'Track'}
    assert destination(downloader, song, None, None) == 'Album/Track.mp3'
    catalog.set_active(candidate)
    with pytest.raises(OSError, match='NAS offline'):
        destination(downloader, song, None, None)
    assert not catalog.entries()
    stored = destination(downloader, song, None, None)
    assert stored == 'nas/Album/Track.mp3'
    assert Downloader.download_count == 2
    assert remote['Album/Track.mp3'] == b'test audio'
    assert catalog.entry(stored)['file'] == stored
    assert list((tmp_path / 'nas-staging').iterdir()) == []
    assert (local / Path('Album/Track.mp3')).read_bytes() == b'test audio'
    catalog.set_active(None)
    assert catalog.active_destination() is None
    assert catalog.destination() == candidate
    assert catalog.entry(stored)
