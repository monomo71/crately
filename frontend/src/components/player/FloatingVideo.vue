<template>
  <aside
    v-if="track"
    ref="frame"
    :style="frameStyle"
    :aria-label="t('player.floatingVideo')"
    class="fixed right-3 bottom-[calc(10rem+env(safe-area-inset-bottom))] z-[45] w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-white/15 bg-[#07080b] text-white shadow-float md:right-6 md:bottom-28"
  >
    <div class="flex items-center gap-1 px-2">
      <button
        type="button"
        :aria-label="t('player.floatingVideoMove')"
        :title="t('player.floatingVideoMove')"
        class="h-8 min-w-0 flex-1 touch-none cursor-grab truncate pl-1 text-left text-[13px] font-medium select-none active:cursor-grabbing"
        @pointerdown="start($event, 'move')"
        @pointermove="movePointer"
        @pointerup="stopPointer"
        @pointercancel="stopPointer"
        @lostpointercapture="stopPointer"
        @keydown="onArrow($event, 'move')"
      >
        {{ track.title }}
      </button>
      <button
        type="button"
        :title="t('player.videoWindow')"
        :aria-label="t('player.videoWindow')"
        class="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-white/15"
        @click="detach"
      >
        <AppIcon name="screen-share" :size="16" />
      </button>
      <button
        type="button"
        :title="t('common.close')"
        :aria-label="t('common.close')"
        class="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-white/15"
        @click="floating = false"
      >
        <AppIcon name="x" :size="16" />
      </button>
    </div>
    <VideoPanel
      v-if="videoUrl"
      :video-url="videoUrl"
      :player="player"
      @video-failed="videoUrl = ''"
    />
    <div v-else class="grid aspect-video place-items-center">
      <CoverArt
        :src="track.hasCover ? track.cover : ''"
        :name="track.album || track.title"
        class="aspect-square h-4/5 max-w-full"
        rounded="rounded-none"
      />
    </div>
    <div class="flex h-5 justify-end">
      <button
        type="button"
        :aria-label="t('player.floatingVideoResize')"
        :title="t('player.floatingVideoResize')"
        class="grid size-5 touch-none cursor-nwse-resize place-items-center text-white/60 hover:text-white"
        @pointerdown="start($event, 'resize')"
        @pointermove="movePointer"
        @pointerup="stopPointer"
        @pointercancel="stopPointer"
        @lostpointercapture="stopPointer"
        @keydown="onArrow($event, 'resize')"
      >
        <AppIcon name="expand" :size="13" />
      </button>
    </div>
  </aside>
</template>

<script>
let rememberedLayout = null
</script>

<script setup>
import { computed, ref, watch } from 'vue'
import { useEventListener } from '@vueuse/core'
import { fitFloatingVideo, resizeFloatingVideo } from '/src/lib/floatingVideoLayout'
import AppIcon from '../ui/AppIcon.vue'
import CoverArt from '../ui/CoverArt.vue'
import VideoPanel from './VideoPanel.vue'
import { usePlayer } from '/src/model/player'
import { usePlayerPrefs } from '/src/model/playerPrefs'
import { useMusicVideo } from '/src/model/musicVideo'
import { useUi } from '/src/model/ui'
import { useVideoWindow } from '/src/model/videoWindow'
import { useI18n } from '/src/i18n'

const player = usePlayer()
const { currentTrack: track } = player
const { floating, openWindow } = useVideoWindow()
const { playVideos } = usePlayerPrefs()
const ui = useUi()
const { t } = useI18n()
const videoUrl = useMusicVideo(track, () => playVideos.value)

const frame = ref(null)
const layout = ref(null)
let gesture = null

function viewport() {
  return {
    width: document.documentElement.clientWidth,
    height: document.documentElement.clientHeight,
  }
}

const frameStyle = computed(() => {
  if (!layout.value) return undefined
  return {
    left: `${layout.value.x}px`,
    top: `${layout.value.y}px`,
    width: `${layout.value.width}px`,
    right: 'auto',
    bottom: 'auto',
  }
})

function currentLayout() {
  if (layout.value) return layout.value
  const { left, top, width } = frame.value.getBoundingClientRect()
  return { x: left, y: top, width }
}

function applyGesture(mode, initial, dx, dy) {
  const bounds = viewport()
  if (mode === 'move') {
    layout.value = fitFloatingVideo(
      { ...initial, x: initial.x + dx, y: initial.y + dy },
      bounds
    )
  } else {
    const ratio = 9 / 16
    const widthDelta = (dx + ratio * dy) / (1 + ratio ** 2)
    layout.value = resizeFloatingVideo(initial, widthDelta, bounds)
  }
  rememberedLayout = layout.value
}

function start(event, mode) {
  if (!event.isPrimary || event.button !== 0 || !frame.value) return
  const initial = currentLayout()
  gesture = { mode, initial, id: event.pointerId, x: event.clientX, y: event.clientY }
  event.currentTarget.setPointerCapture(event.pointerId)
}

function movePointer(event) {
  if (gesture?.id !== event.pointerId) return
  applyGesture(
    gesture.mode,
    gesture.initial,
    event.clientX - gesture.x,
    event.clientY - gesture.y
  )
}

function stopPointer(event) {
  if (gesture?.id === event.pointerId) gesture = null
}

function onArrow(event, mode) {
  const offsets = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[event.key]
  if (!offsets || !frame.value) return
  event.preventDefault()
  event.stopPropagation()
  const step = event.shiftKey ? 32 : 12
  applyGesture(mode, currentLayout(), offsets[0] * step, offsets[1] * step)
}

watch(frame, (element) => {
  if (!element) return
  layout.value = fitFloatingVideo(rememberedLayout || currentLayout(), viewport())
})

useEventListener('resize', () => {
  if (layout.value) layout.value = fitFloatingVideo(layout.value, viewport())
})

function detach() {
  if (!openWindow()) ui.toast(t('player.karaokeWindowBlocked'), { kind: 'error' })
}
</script>
