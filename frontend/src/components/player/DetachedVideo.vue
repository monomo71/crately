<template>
  <main class="flex h-dvh flex-col bg-black p-3 text-white sm:p-5">
    <h1 class="truncate pb-2 text-sm font-medium">
      {{ track?.title || t('player.nowPlaying') }}
    </h1>
    <div class="grid min-h-0 flex-1 place-items-center">
      <VideoPanel
        v-if="src"
        :video-url="src"
        :player="mirror"
        @video-failed="failedSource = src"
      />
      <CoverArt
        v-else-if="track"
        :src="track.cover"
        :name="track.album || track.title"
        class="aspect-square h-full max-h-[65dvh] max-w-full"
      />
    </div>
  </main>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { STAGE_PING_MS, STAGE_TIMEOUT_MS } from '/src/lib/karaokeStage'
import { useI18n } from '/src/i18n'
import CoverArt from '../ui/CoverArt.vue'
import VideoPanel from './VideoPanel.vue'

const { t } = useI18n()
const track = ref(null)
const source = ref('')
const failedSource = ref('')
const src = computed(() => source.value === failedSource.value ? '' : source.value)
const mirror = {
  currentTime: ref(0),
  playbackRate: ref(1),
  isPlaying: ref(false),
}
const id = new URLSearchParams(location.search).get('host')
const channel = id && typeof BroadcastChannel === 'function'
  ? new BroadcastChannel('downtify-video:' + id)
  : null
let lastHeard = 0

function ping() {
  channel.postMessage({ type: 'ping' })
  if (Date.now() - lastHeard <= STAGE_TIMEOUT_MS) return
  track.value = null
  source.value = ''
  mirror.isPlaying.value = false
}

function disconnect() {
  channel?.postMessage({ type: 'bye' })
}

if (channel) {
  channel.onmessage = ({ data }) => {
    if (data?.type !== 'video-state') return
    lastHeard = Date.now()
    track.value = data.track
    if (source.value !== data.src) failedSource.value = ''
    source.value = data.src
    mirror.currentTime.value = data.time
    mirror.playbackRate.value = data.rate
    mirror.isPlaying.value = data.playing
  }
  ping()
}

const timer = channel ? setInterval(ping, STAGE_PING_MS) : null
window.addEventListener('pagehide', disconnect)
onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('pagehide', disconnect)
  disconnect()
  channel?.close()
})
</script>
