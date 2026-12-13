<template>
  <SettingGroup :title="t('storage.title')">
    <SettingRow :label="t('storage.destination')" :description="t('storage.hint')" stacked>
      <form class="w-full space-y-3" @submit.prevent="check(false)">
        <fieldset :disabled="busy || loading" class="space-y-3">
          <UiSelect
            v-model="form.kind"
            :label="t('storage.destination')"
            :options="[
              { value: 'folder', label: t('storage.folder') },
              { value: 'smb', label: 'SMB' },
            ]"
          />
          <UiInput
            v-if="form.kind === 'folder'"
            v-model.trim="form.path"
            :label="t('storage.path')"
            placeholder="/music/collection"
          />
          <div v-else class="grid gap-3 sm:grid-cols-2">
            <UiInput v-model.trim="form.server" :label="t('storage.server')" />
            <UiInput v-model.trim="form.share" :label="t('storage.share')" />
            <UiInput v-model.trim="form.folder" :label="t('storage.subfolder')" />
            <UiInput v-model.trim="form.username" :label="t('auth.username')" />
            <UiInput
              v-model="form.password"
              :label="t('auth.password')"
              type="password"
              :placeholder="usesSavedPassword ? t('storage.passwordSaved') : ''"
              autocomplete="off"
            />
          </div>
          <p>{{ t(active ? 'storage.activeNas' : 'storage.activeLocal') }}</p>
          <div class="flex flex-wrap gap-2">
            <UiButton type="submit" :loading="busy" :disabled="loading">
              {{ t('storage.test') }}
            </UiButton>
            <UiButton type="button" :disabled="busy || loading" @click="check(true)">
              {{ t('storage.save') }}
            </UiButton>
            <UiButton v-if="active || savedDestination?.kind === 'smb'" type="button" @click="setActive(!active)">
              {{ t(active ? 'storage.useLocal' : 'storage.useNas') }}
            </UiButton>
          </div>
        </fieldset>
        <p v-if="message" role="status" :class="ok ? 'text-accent' : 'text-danger'">
          {{ message }}
        </p>
      </form>
    </SettingRow>
    <NasInboxSettings v-if="active" />
    <SettingRow v-if="active" :label="t('storage.speedTitle')" :description="t('storage.speedHint')" stacked>
      <UiButton type="button" :loading="speedBusy" :disabled="speedBusy || copyBusy || copy.status === 'running'" @click="testSpeed">
        {{ t('storage.speedTitle') }}
      </UiButton>
      <p v-if="speedError" class="mt-2 text-danger" role="status">{{ t('storage.speedFailed') }}</p>
      <p v-if="speed" class="mt-2" role="status">
        {{ t('storage.speedResult', {
          connect: speed.connect_ms,
          write: formatBytes(speed.write_bytes_per_second),
          read: formatBytes(speed.read_bytes_per_second),
        }) }}
      </p>
      <p v-if="speed" class="mt-1" role="status">
        {{ speed.samba_read_bytes_per_second
          ? t('storage.speedSamba', { read: formatBytes(speed.samba_read_bytes_per_second) })
          : t('storage.speedSambaUnavailable') }}
      </p>
    </SettingRow>
    <SettingRow v-if="active" :label="t('storage.migrationTitle')" :description="t('storage.migrationHint')" stacked>
      <UiButton type="button" :loading="previewBusy" :disabled="busy || previewBusy" @click="loadPreview">
        {{ t('storage.migrationPreview') }}
      </UiButton>
      <p v-if="previewError" class="mt-2 text-danger" role="status">{{ t('storage.migrationFailed') }}</p>
      <div v-if="preview" class="mt-3 space-y-1" role="status">
        <p>{{ t('storage.migrationCounts', { ...preview, size: formatBytes(preview.bytes) }) }}</p>
        <p>{{ t('storage.migrationNas', { count: preview.nas_audio }) }}</p>
        <p v-if="preview.occupied">{{ t('storage.migrationOccupied', { count: preview.occupied }) }}</p>
      </div>
      <div class="mt-4 space-y-2">
        <p>{{ t('storage.cleanupHint') }}</p>
        <UiButton type="button" :disabled="speedBusy || previewBusy || copyBusy || copy.status === 'running'" @click="cleanupLocal">
          {{ t('storage.cleanupStart') }}
        </UiButton>
      </div>
      <div v-if="preview?.audio || copy.status !== 'idle'" class="mt-3 space-y-2">
        <p>{{ t('storage.copyHint') }}</p>
        <UiButton type="button" :disabled="speedBusy || previewBusy || copyBusy || copy.status === 'running'" @click="startCopy(false)">
          {{ t('storage.copyStart') }}
        </UiButton>
        <UiButton type="button" class="ml-2" :disabled="speedBusy || previewBusy || copyBusy || copy.status === 'running'" @click="startCopy(true)">
          {{ t('storage.switchPlayback') }}
        </UiButton>
        <p class="text-sm">{{ t('storage.switchPlaybackHint') }}</p>
        <p v-if="copy.status === 'done' && copy.switched" role="status">
          {{ t('storage.switchPlaybackDone', { count: copy.switched }) }}
        </p>
        <p v-if="copyError" class="text-danger" role="status">{{ t('storage.copyError') }}</p>
        <p v-if="copy.status !== 'idle'" role="status">
          {{ copy.cleanup
            ? t(copy.status === 'running' ? 'storage.cleanupRunning' : 'storage.cleanupDone', {
                ...copy, size: formatBytes(copy.removed_bytes)
              })
            : t(copy.status === 'running' ? 'storage.copyRunning' : 'storage.copyFinished', copy) }}
        </p>
        <p v-if="!copy.cleanup && copy.seconds > 0">
          {{ t('storage.copyThroughput', {
            verified: formatBytes(copy.verified_bytes),
            sent: formatBytes(copy.uploaded_bytes),
            rate: formatBytes(copy.verified_bytes / copy.seconds),
          }) }}
        </p>
        <p v-if="copy.status === 'running'">
          {{ t('storage.copyElapsed', { seconds: Math.floor(copy.seconds || 0) }) }}
        </p>
        <ul v-if="copy.active?.length" class="space-y-2">
          <li v-for="file in copy.active" :key="file.path" class="break-all">
            <p>{{ file.path }}</p>
            <p class="text-sm">
              {{ t(`storage.copyPhase.${file.phase}`) }}
              <span v-if="file.phase !== 'prepare' && file.phase !== 'publish'">
                · {{ formatBytes(file.bytes) }} / {{ formatBytes(file.size) }}
              </span>
            </p>
          </li>
        </ul>
        <p v-else-if="copy.status === 'running' && !copy.cleanup">{{ t('storage.copyPreparing') }}</p>
        <ul v-if="copy.issues?.length" class="list-disc pl-5">
          <li v-for="issue in copy.issues" :key="issue.path">
            {{ t(issue.kind === 'conflicts' ? 'storage.copyConflict' : 'storage.copyIssue', issue) }}
          </li>
        </ul>
      </div>
    </SettingRow>
  </SettingGroup>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import UiButton from '/src/components/ui/UiButton.vue'
import UiInput from '/src/components/ui/UiInput.vue'
import UiSelect from '/src/components/ui/UiSelect.vue'
import { useI18n } from '/src/i18n'
import { formatBytes } from '/src/lib/format'
import API from '/src/model/api'
import { useUi } from '/src/model/ui'
import NasInboxSettings from './NasInboxSettings.vue'
import SettingGroup from './SettingGroup.vue'
import SettingRow from './SettingRow.vue'

const { t } = useI18n()
const ui = useUi()
const form = reactive({
  kind: 'folder', path: '', server: '', share: '', folder: '', username: '', password: '',
})
const loading = ref(true)
const active = ref(false)
const copy = ref({ status: 'idle' })
const copyBusy = ref(false)
const speedBusy = ref(false)
const speedError = ref(false)
const speed = ref(null)
const copyError = ref(false)
let copyTimer
let disposed = false
const preview = ref(null)
const previewBusy = ref(false)
const previewError = ref(false)
const hasPassword = ref(false)
const busy = ref(false)
const ok = ref(false)
const message = ref('')
const savedDestination = ref(null)
const usesSavedPassword = computed(() =>
  hasPassword.value && savedDestination.value && form.kind === 'smb' &&
  ['kind', 'server', 'share', 'folder', 'username'].every(
    (field) => form[field] === savedDestination.value[field]
  )
)


onMounted(async () => {
  try {
    const { data } = await API.getStorageCandidate()
    if (data.candidate) Object.assign(form, data.candidate)
    savedDestination.value = data.candidate
    hasPassword.value = data.has_password
    active.value = data.active
    if (active.value) void refreshCopy()
  } catch {
    message.value = t('storage.failed')
  } finally {
    loading.value = false
  }
})

async function check(save) {
  if (busy.value) return
  busy.value = true
  message.value = ''
  try {
    const { data } = await API.testStorageCandidate({ ...form, save })
    ok.value = data.ok
    if (data.ok && save) {
      Object.assign(form, data.candidate)
      savedDestination.value = data.candidate
      hasPassword.value = data.has_password
    }
    message.value = data.ok
      ? t(save ? 'storage.saved' : 'storage.passed')
      : t('storage.failedStep', { step: t(`storage.steps.${data.code}`) })
  } catch {
    ok.value = false
    message.value = t('storage.failed')
  } finally {
    form.password = ''
    busy.value = false
  }
}
onBeforeUnmount(() => {
  disposed = true
  clearTimeout(copyTimer)
})

async function refreshCopy() {
  try {
    const { data } = await API.getStorageMigrationCopy()
    copy.value = data
    copyError.value = false
  } catch {
    copyError.value = true
  }
  if (!disposed && copy.value.status === 'running') {
    copyTimer = setTimeout(refreshCopy, 1500)
  }
}

async function cleanupLocal() {
  const confirm = await ui.confirm({
    title: t('storage.cleanupStart'),
    body: t('storage.cleanupConfirm'),
    confirmLabel: t('storage.cleanupStart'),
    danger: true,
  })
  if (confirm) await startCopy(false, true)
}

async function startCopy(switchPlayback, cleanup = false) {
  copyBusy.value = true
  copyError.value = false
  clearTimeout(copyTimer)
  try {
    const { data } = await API.startStorageMigrationCopy(switchPlayback, cleanup)
    copy.value = data
    if (data.status === 'running') void refreshCopy()
  } catch {
    copyError.value = true
  } finally {
    copyBusy.value = false
  }
}

async function testSpeed() {
  speedBusy.value = true
  speedError.value = false
  speed.value = null
  try {
    const { data } = await API.testStorageSpeed()
    speed.value = data
  } catch {
    speedError.value = true
  } finally {
    speedBusy.value = false
  }
}

async function loadPreview() {
  previewBusy.value = true
  previewError.value = false
  preview.value = null
  try {
    const { data } = await API.previewStorageMigration()
    preview.value = data
  } catch {
    previewError.value = true
  } finally {
    previewBusy.value = false
  }
}

async function setActive(value) {
  preview.value = null
  previewError.value = false
  busy.value = true
  message.value = ''
  try {
    const { data } = await API.setStorageActive(value)
    ok.value = data.ok
    if (data.ok) active.value = data.active
    else message.value = t(`storage.steps.${data.code}`)
  } catch {
    ok.value = false
    message.value = t('storage.failed')
  } finally {
    busy.value = false
  }
}
</script>
