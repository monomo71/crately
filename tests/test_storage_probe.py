"""A storage probe handles disposable files and never saves credentials."""

from unittest.mock import Mock

import pytest

from downtify.library import storage_probe as storage
from downtify.library.nas_catalog import NasCatalog
from downtify.web.routes import settings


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
    assert storage.read_candidate(path) == (candidate, False)
    assert 'password' not in path.read_text()
    with pytest.raises(ValueError, match='invalid_share'):
        storage.candidate_from({**form, 'folder': '../Private'})


def test_smb_password_is_encrypted_and_bound_to_storage_location(tmp_path):
    candidate = storage.candidate_from({
        'kind': 'smb',
        'server': 'nas.local',
        'share': 'Music',
        'username': 'listener',
    })
    path = tmp_path / storage.CONFIG_NAME
    storage.save_candidate(path, candidate, 'private-test-password')

    assert 'private-test-password' not in path.read_text()
    assert storage.read_candidate(path) == (candidate, True)
    assert storage.read_password(path, candidate) == 'private-test-password'
    assert not storage.read_password(
        path, {**candidate, 'server': 'other.local'}
    )
    for file in tmp_path.iterdir():
        assert file.stat().st_mode & 0o077 == 0

    storage.save_candidate(path, {'kind': 'folder', 'path': str(tmp_path)})
    assert not storage.read_password(path, candidate)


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


@pytest.mark.asyncio
async def test_storage_endpoint_reuses_password_without_returning_it(
    tmp_path, monkeypatch
):
    request = Mock()
    monkeypatch.setattr(settings.state, 'nas_catalog', None)
    monkeypatch.setattr(settings.deps, 'request_is_admin', lambda _: True)
    monkeypatch.setattr(
        settings.state, 'settings_path', tmp_path / 'settings.json'
    )
    observed = []

    def probe(candidate, password):
        observed.append(password)
        return {'ok': password == 'working-test-password'}

    monkeypatch.setattr(storage, 'probe', probe)
    form = {
        'kind': 'smb',
        'server': 'nas.local',
        'share': 'Music',
        'username': 'listener',
    }

    async def payload(_):
        return form

    monkeypatch.setattr(settings.deps, 'json_object', payload)
    form.update(password='working-test-password', save=True)
    saved = await settings.test_storage_candidate(request)
    assert saved == {
        'ok': True,
        'candidate': storage.candidate_from(form),
        'has_password': True,
    }
    assert await settings.get_storage_candidate(request) == {
        'active': False,
        'candidate': storage.candidate_from(form),
        'has_password': True,
    }
    form.update(password='bad-replacement')
    assert not (await settings.test_storage_candidate(request))['ok']
    form.update(password='', save=False)
    assert (await settings.test_storage_candidate(request))['ok']
    assert observed == [
        'working-test-password',
        'bad-replacement',
        'working-test-password',
    ]


@pytest.mark.asyncio
async def test_storage_activation_preserves_catalog_and_saved_password(
    tmp_path, monkeypatch
):
    config = tmp_path / storage.CONFIG_NAME
    catalog = NasCatalog(tmp_path / 'nas.db')
    candidate = storage.candidate_from({
        'kind': 'smb',
        'server': 'nas.local',
        'share': 'Music',
        'username': 'listener',
    })
    storage.save_candidate(config, candidate, 'test-password')
    monkeypatch.setattr(
        settings.state, 'settings_path', tmp_path / 'settings.json'
    )
    monkeypatch.setattr(settings.state, 'nas_catalog', catalog)
    monkeypatch.setattr(settings.deps, 'request_is_admin', lambda _: True)
    form = {'active': True}

    async def payload(_):
        return form

    monkeypatch.setattr(settings.deps, 'json_object', payload)
    monkeypatch.setattr(
        storage, 'probe', lambda *_: {'ok': False, 'code': 'write'}
    )
    assert (await settings.set_storage_active(Mock()))['ok'] is False
    assert catalog.active_destination() is None

    def probe(location, password):
        assert location == candidate
        assert password == 'test-password'
        return {'ok': True}

    monkeypatch.setattr(storage, 'probe', probe)
    assert await settings.set_storage_active(Mock()) == {
        'ok': True,
        'active': True,
    }
    assert NasCatalog(tmp_path / 'nas.db').active_destination() == candidate
    form['active'] = False
    assert await settings.set_storage_active(Mock()) == {
        'ok': True,
        'active': False,
    }
    assert catalog.destination() == candidate
