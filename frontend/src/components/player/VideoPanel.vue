<template>
  <div
    ref="videoFrame"
    class="overflow-hidden bg-black"
    :class="expanded ? 'fixed inset-0 z-[80]' : 'relative aspect-video max-h-full w-full rounded-xl'"
    @fullscreenchange="nativeFullscreen = documentFullscreen()"
    @keydown.esc.stop="closeFullscreen"
  >
    <MusicVideo
      :key="videoUrl"
      :src="videoUrl"
      :player="player"
      :label="t('player.video')"
      class="object-contain"
      @failed="emit('video-failed')"
    />
    <div
      v-if="$slots.actions && !expanded && !nativeFullscreen"
      class="absolute right-12 bottom-2 flex gap-1"
    >
      <slot name="actions" />
    </div>
    <button
      type="button"
      :aria-label="fullscreenLabel"
      :title="fullscreenLabel"
      class="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-black/70 text-white hover:bg-black"
      @click="fullscreen"
    >
      <AppIcon :name="expanded || nativeFullscreen ? 'x' : 'expand'" :size="17" />
    </button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppIcon from '../ui/AppIcon.vue'
import MusicVideo from './MusicVideo.vue'
import { useI18n } from '/src/i18n'

defineProps({
  videoUrl: { type: String, default: '' },
  player: { type: Object, required: true },
})

const emit = defineEmits(['video-failed'])
const videoFrame = ref(null)
const expanded = ref(false)
const nativeFullscreen = ref(false)
const { t } = useI18n()
const fullscreenLabel = computed(() =>
  t(expanded.value || nativeFullscreen.value ? 'common.close' : 'player.fullscreen')
)

function documentFullscreen() {
  return document.fullscreenElement === videoFrame.value
}

async function closeFullscreen() {
  expanded.value = false
  if (nativeFullscreen.value) await document.exitFullscreen()
}

async function fullscreen() {
  if (expanded.value || nativeFullscreen.value) {
    await closeFullscreen()
    return
  }
  const frame = videoFrame.value
  if (!frame) return
  try {
    if (document.fullscreenEnabled && frame.requestFullscreen) {
      await frame.requestFullscreen()
      if (documentFullscreen()) return
    } else {
      const video = frame.querySelector('video')
      if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen()
        return
      }
    }
  } catch {
    // Embedded browsers can refuse native fullscreen.
  }
  expanded.value = true
}

</script>
