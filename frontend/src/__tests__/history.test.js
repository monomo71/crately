import { afterEach, describe, expect, it } from 'vitest'
import { albumKey, artistKey } from '../lib/library'

const KEY = 'downtify-recent-contexts'
const store = {}
globalThis.localStorage = {
  getItem: (key) => (key in store ? store[key] : null),
  setItem: (key, value) => {
    store[key] = String(value)
  },
  removeItem: (key) => {
    delete store[key]
  },
}

const { availableRecent, useHistory } = await import('../model/history')

describe('history', () => {
  afterEach(() => {
    localStorage.removeItem(KEY)
    useHistory().recent.value = []
  })

  it('shows only playable library entries and uses the current album cover', () => {
    const currentAlbum = { type: 'album', title: 'Innuendo', subtitle: 'Queen' }
    const missingAlbum = { type: 'album', title: 'The Miracle', subtitle: 'Queen' }
    const missingArtist = { type: 'artist', title: 'R.E.M.' }
    const currentArtist = { type: 'artist', title: 'Queen' }
    const emptyPlaylist = { type: 'playlist', title: 'Empty' }
    const podcast = { type: 'podcast', title: 'Talk' }

    expect(
      availableRecent(
        [missingAlbum, currentAlbum, missingArtist, currentArtist, emptyPlaylist, podcast],
        {
          albums: [{ key: albumKey('Queen', 'Innuendo'), trackCount: 17, cover: '/new-cover' }],
          artists: [{ key: artistKey('Queen'), trackCount: 17, cover: '/artist-cover' }],
          playlists: [{ name: 'Empty', fileCount: 0 }],
        }
      )
    ).toEqual([
      { ...currentAlbum, cover: '/new-cover' },
      { ...currentArtist, cover: '/artist-cover' },
      podcast,
    ])
  })

  it('rewrites a renamed playlist in Jump back in', () => {
    const history = useHistory()
    history.remember({
      type: 'playlist',
      title: 'tesdte',
      route: { name: 'Playlist', query: { name: 'tesdte' } },
      cover: '/cover?file=a.mp3',
    })
    history.retitlePlaylist('tesdte', 'Late night')
    expect(history.recent.value).toHaveLength(1)
    expect(history.recent.value[0]).toMatchObject({
      title: 'Late night',
      route: { name: 'Playlist', query: { name: 'Late night' } },
    })
    const stored = JSON.parse(localStorage.getItem(KEY))
    expect(stored[0].title).toBe('Late night')
  })
})
