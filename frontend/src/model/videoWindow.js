import { effectScope, ref, watch } from 'vue'
import { v4 as uuid } from 'uuid'
import config from '/src/config'
import { useMusicVideo } from '/src/model/musicVideo'
import { usePlayer } from '/src/model/player'
import { usePlayerPrefs } from '/src/model/playerPrefs'
import { STAGE_TIMEOUT_MS } from '/src/lib/karaokeStage'

const hostKey = 'downtify-video-host'
const floating = ref(false)
const detached = ref(false)
let popup = null
let channel = null
let timeout = null

function savedHost() {
  try {
    return sessionStorage.getItem(hostKey)
  } catch {
    return null
  }
}

function attach(id) {
  if (channel) return
  const player = usePlayer()
  const { playVideos } = usePlayerPrefs()
  channel = new BroadcastChannel('downtify-video:' + id)
  let live = null
  let src = null

  function disconnect() {
    clearTimeout(timeout)
    detached.value = false
    live?.stop()
    live = null
  }

  function publish() {
    const track = player.currentTrack.value
    channel.postMessage({
      type: 'video-state',
      track: track && {
        title: track.title,
        album: track.album,
        cover: track.hasCover ? track.cover : '',
      },
      src: src.value,
      time: player.currentTime.value,
      rate: player.playbackRate.value,
      playing: player.isPlaying.value,
    })
  }

  channel.onmessage = ({ data }) => {
    if (data?.type === 'bye') disconnect()
    if (data?.type !== 'ping') return
    detached.value = true
    if (!live) {
      live = effectScope(true)
      live.run(() => {
        src = useMusicVideo(player.currentTrack, () => playVideos.value)
        watch(
          [player.currentTrack, player.currentTime, player.isPlaying, player.playbackRate, src],
          publish
        )
      })
    }
    clearTimeout(timeout)
    timeout = setTimeout(disconnect, STAGE_TIMEOUT_MS)
    publish()
  }
}

function showFloating() {
  floating.value = true
  if (popup && !popup.closed) popup.close()
}

function openWindow() {
  if (typeof BroadcastChannel !== 'function') return false
  let id = savedHost()
  if (!id) {
    id = uuid()
    try {
      sessionStorage.setItem(hostKey, id)
    } catch {
      // The window can still follow this tab until it reloads.
    }
  }
  attach(id)
  if (popup && !popup.closed) {
    popup.focus()
    return true
  }
  popup = window.open(
    `${config.BASEURL}/video.html?host=${encodeURIComponent(id)}`,
    'downtify-video-' + id,
    'popup,width=960,height=600'
  )
  if (!popup) return false
  floating.value = false
  popup.focus()
  return true
}

function resume() {
  const id = savedHost()
  if (id && typeof BroadcastChannel === 'function') attach(id)
}

export function useVideoWindow() {
  return { floating, detached, showFloating, openWindow, resume }
}
