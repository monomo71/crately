// "Jump back in": the albums, playlists and artists played recently.
import { ref } from 'vue'
import { albumKey, artistKey, itemTrackCount } from '/src/lib/library'

const STORAGE_KEY = 'downtify-recent-contexts'
const LIMIT = 12

function read() {
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

function persist(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    // ignore
  }
}

function entryId(entry) {
  return `${entry.type}:${entry.title}:${entry.subtitle || ''}`
}

function playlistNameOf(entry) {
  return String(entry?.route?.query?.name || '')
}

const recent = ref(read())

/** `entry`: { type, title, subtitle, route, cover } */
function remember(entry) {
  if (!entry?.type || !entry?.title) return
  const id = entryId(entry)
  const next = [
    { ...entry, id, playedAt: Date.now() },
    ...recent.value.filter((item) => item.id !== id),
  ].slice(0, LIMIT)
  recent.value = next
  persist(next)
}

function retitlePlaylist(previous, name, displayName = name) {
  const from = String(previous || '')
  const to = String(name || '')
  if (!from || !to || (from === to && displayName === to)) return
  const next = []
  const seen = new Set()
  for (const entry of recent.value) {
    let item = entry
    if (entry.type === 'playlist') {
      const listed = playlistNameOf(entry)
      if (listed === from || entry.title === from) {
        const route = entry.route
          ? {
              ...entry.route,
              query: { ...(entry.route.query || {}), name: to },
            }
          : { name: 'Playlist', query: { name: to } }
        item = { ...entry, title: displayName, route }
        item.id = entryId(item)
      }
    }
    if (seen.has(item.id)) continue
    seen.add(item.id)
    next.push(item)
  }
  recent.value = next
  persist(next)
}

export function availableRecent(entries, { albums, artists, playlists }) {
  const albumsByKey = new Map(albums.map((album) => [album.key, album]))
  const artistsByKey = new Map(artists.map((artist) => [artist.key, artist]))
  const playlistsByName = new Map(playlists.map((playlist) => [playlist.name, playlist]))

  return entries.flatMap((entry) => {
    const query = entry.route?.query || {}
    if (entry.type === 'album') {
      const album = albumsByKey.get(
        albumKey(query.artist || entry.subtitle, query.title || entry.title)
      )
      return album && itemTrackCount(album)
        ? [{ ...entry, cover: album.cover }]
        : []
    }
    if (entry.type === 'artist') {
      const artist = artistsByKey.get(artistKey(query.name || entry.title))
      return artist && itemTrackCount(artist)
        ? [{ ...entry, cover: artist.cover }]
        : []
    }
    if (entry.type === 'playlist') {
      const playlist = playlistsByName.get(query.name || entry.title)
      return playlist && itemTrackCount(playlist)
        ? [{
            ...entry,
            title: playlist.title,
            cover: playlist.cover || playlist.covers[0] || '',
            covers: playlist.covers,
            route: { name: 'Playlist', query: { name: playlist.name } },
          }]
        : []
    }
    return [entry]
  })
}

export function useHistory() {
  return { recent, remember, retitlePlaylist }
}
