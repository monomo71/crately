<template>
  <SettingRow :label="t('storage.inboxTitle')" :description="t('storage.inboxHint')" stacked>
    <form class="w-full space-y-3" @submit.prevent="save">
      <fieldset :disabled="loading || busy || scan.status === 'running'" class="space-y-3">
        <div class="grid gap-3 sm:grid-cols-2">
          <UiInput v-model.trim="form.folder" :label="t('storage.inboxFolder')" placeholder="Uploads" />
          <UiInput v-model="form.interval_minutes" type="number" :min="0" :max="10080" :label="t('storage.inboxInterval')" />
        </div>
        <label class="flex items-center gap-2">
          <input v-model="form.videos" type="checkbox" />
          {{ t('storage.inboxVideos') }}
        </label>
        <div class="flex flex-wrap gap-2">
          <UiButton type="submit" :disabled="!dirty">{{ t('storage.inboxSave') }}</UiButton>
          <UiButton type="button" :disabled="dirty || !saved.folder" @click="start">
            {{ t('storage.inboxScan') }}
          </UiButton>
        </div>
      </fieldset>
      <p v-if="error" class="text-danger" role="status">{{ error }}</p>
      <p v-if="scan.status !== 'idle'" role="status">
        {{ t(scan.status === 'running' ? 'storage.inboxRunning' : 'storage.inboxDone', scan) }}
      </p>
      <p v-if="scan.error" class="text-danger">{{ t('storage.inboxFailed') }}</p>
      <ul v-if="scan.issues?.length" class="list-disc break-all pl-5">
        <li v-for="file in scan.issues" :key="file">{{ file }}</li>
      </ul>
    </form>
  </SettingRow>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import UiButton from '/src/components/ui/UiButton.vue'
import UiInput from '/src/components/ui/UiInput.vue'
import { useI18n } from '/src/i18n'
import API from '/src/model/api'
import SettingRow from './SettingRow.vue'

const { t } = useI18n()
const form = reactive({ folder: '', interval_minutes: 0, videos: false })
const saved = ref({ ...form })
const scan = ref({ status: 'idle' })
const loading = ref(true)
const busy = ref(false)
const error = ref('')
const dirty = computed(() => Object.keys(form).some((key) => String(form[key]) !== String(saved.value[key])))
let disposed = false
let timer

function receiveConfig(config) {
  Object.assign(form, config)
  saved.value = { ...config }
}

async function refresh(initial = false) {
  try {
    const { data } = await API.getStorageInbox()
    if (initial) receiveConfig(data.config)
    scan.value = data.scan
  } catch {
    if (initial) error.value = t('storage.inboxFailed')
  } finally {
    loading.value = false
    if (!disposed) timer = setTimeout(refresh, scan.value.status === 'running' ? 1500 : 10000)
  }
}

onMounted(() => refresh(true))
onBeforeUnmount(() => {
  disposed = true
  clearTimeout(timer)
})

async function save() {
  busy.value = true
  error.value = ''
  try {
    const { data } = await API.saveStorageInbox({ ...form })
    receiveConfig(data)
  } catch {
    error.value = t('storage.inboxBadConfig')
  } finally {
    busy.value = false
  }
}

async function start() {
  busy.value = true
  error.value = ''
  try {
    const { data } = await API.scanStorageInbox()
    scan.value = data
    clearTimeout(timer)
    if (!disposed) timer = setTimeout(refresh, 1500)
  } catch {
    error.value = t('storage.inboxFailed')
  } finally {
    busy.value = false
  }
}
</script>
