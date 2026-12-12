"""A storage probe handles disposable files and never saves credentials."""

from unittest.mock import Mock

import pytest

from downtify.library import storage_probe as storage


def test_local_probe_preserves_existing_files(tmp_path):
    track = tmp_path / 'collection.txt'
    track.write_text('existing data')

    candidate = storage.candidate_from({
        'kind': 'folder',
        'path': str(tmp_path),
    })
    assert storage.probe(candidate, '') == {'ok': True}
    assert list(tmp_path.iterdir()) == [track]
    assert track.read_text() == 'existing data'


def test_smb_path_validation_and_password_is_not_persisted(tmp_path):
    form = {
        'kind': 'smb',
        'server': 'nas.local',
        'share': 'Music',
        'folder': 'Archive/Albums',
        'username': 'listener',
        'password': 'secret-test-password',
    }
    candidate = storage.candidate_from(form)
    path = tmp_path / storage.CONFIG_NAME
    storage.save_candidate(path, candidate)
    assert storage.read_candidate(path) == candidate
    assert 'password' not in path.read_text()
    with pytest.raises(ValueError, match='invalid_share'):
        storage.candidate_from({**form, 'folder': '../Private'})


def test_smb_test_uses_new_session_and_cleans_up(tmp_path, monkeypatch):
    client = Mock()
    monkeypatch.setattr(storage, 'smbclient', client)
    seen = []

    def translate(path):
        prefix = r'\\nas.local\Music\Albums'
        seen.append(path)
        assert path.startswith(prefix)
        return tmp_path.joinpath(*path[len(prefix) :].strip('\\').split('\\'))

    client.scandir.side_effect = lambda path, **_: storage.os.scandir(
        translate(path)
    )
    client.open_file.side_effect = lambda path, mode, **_: translate(
        path
    ).open(mode)
    client.rename.side_effect = lambda src, dst, **_: translate(src).rename(
        translate(dst)
    )
    client.remove.side_effect = lambda path, **_: translate(path).unlink()
    candidate = storage.candidate_from({
        'kind': 'smb',
        'server': 'nas.local',
        'share': 'Music',
        'folder': 'Albums',
        'username': 'listener',
    })

    assert storage.probe(candidate, 'secret-for-test') == {'ok': True}
    assert len(seen) == 6
    assert list(tmp_path.iterdir()) == []
    session = client.register_session.call_args.kwargs
    assert session['password'] == 'secret-for-test'
    assert (
        session['connection_cache']
        is client.reset_connection_cache.call_args.kwargs['connection_cache']
    )
