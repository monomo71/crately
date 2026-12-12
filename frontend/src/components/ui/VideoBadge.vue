<template>
  <span
    v-if="hasSavedVideo(file)"
    class="inline-flex shrink-0 align-middle opacity-75"
    role="img"
    :aria-label="t('player.video')"
    :title="t('player.video')"
  >
    <AppIcon name="video" :size="15" />
  </span>
</template>

<script setup>
import { watch } from 'vue'
import AppIcon from './AppIcon.vue'
import { useI18n } from '/src/i18n'
import { hasSavedVideo, loadVideoAvailability } from '/src/model/videoAvailability'

const props = defineProps({ file: { type: String, default: '' } })
const { t } = useI18n()

watch(
  () => props.file,
  (file) => {
    if (file) loadVideoAvailability()
  },
  { immediate: true }
)
</script>
