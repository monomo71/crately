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
  </SettingGroup>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import UiButton from '/src/components/ui/UiButton.vue'
import UiInput from '/src/components/ui/UiInput.vue'
import UiSelect from '/src/components/ui/UiSelect.vue'
import { useI18n } from '/src/i18n'
import API from '/src/model/api'
import SettingGroup from './SettingGroup.vue'
import SettingRow from './SettingRow.vue'

const { t } = useI18n()
const form = reactive({
  kind: 'folder', path: '', server: '', share: '', folder: '', username: '', password: '',
})
const loading = ref(true)
const active = ref(false)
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
async function setActive(value) {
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
