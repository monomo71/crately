import { shallowRef } from 'vue'
import API from '/src/model/api'

const files = shallowRef(new Set())
let requested = false
let pending = null
let refreshTimer = null

function refresh() {
  if (pending) return pending
  pending = API.getMusicVideoAvailability()
    .then(({ data }) => {
      files.value = new Set(data)
      requested = true
    })
    .catch(() => {})
    .finally(() => {
      pending = null
    })
  return pending
}

API.onMessage((data) => {
  if (data?.type !== 'library_changed' || (!requested && !pending)) return
  clearTimeout(refreshTimer)
  refreshTimer = setTimeout(async () => {
    await pending
    await refresh()
  }, 300)
})

export function loadVideoAvailability() {
  if (!requested) void refresh()
}

export function hasSavedVideo(file) {
  return files.value.has(file)
}

export function markSavedVideo(file) {
  files.value = new Set([...files.value, file])
}
