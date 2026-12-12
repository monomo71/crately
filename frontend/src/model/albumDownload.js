import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '/src/i18n'
import API from '/src/model/api'
import { syncQueueFromServer } from '/src/model/download'
import { useUi } from '/src/model/ui'

const pendingAlbums = ref(new Set())
const normalize = (value) => String(value || '').trim().toLowerCase()

export function useAlbumDownload(navigate) {
  const router = useRouter()
  const goTo = navigate || ((to) => router.push(to))
  const ui = useUi()
  const { t } = useI18n()

  async function whilePending(key, run) {
    if (pendingAlbums.value.has(key)) return
    pendingAlbums.value.add(key)
    try {
      await run()
    } catch (err) {
      ui.toast(err?.response?.data?.detail || t('toast.actionFailed'), {
        kind: 'error',
      })
    } finally {
      pendingAlbums.value.delete(key)
    }
  }

  function downloadAlbum(url) {
    return whilePending(url, async () => {
      const { data } = await API.downloadAlbum(url, {
        wait: false,
        skipInAlbum: true,
      })
      const count = data.job_ids.length
      if (!count) {
        ui.toast(t('link.allInLibrary'), { kind: 'success' })
        return
      }
      void syncQueueFromServer().catch(() => {})
      ui.toast(t('toast.queuedTracks', { count, name: data.album }), {
        kind: 'success',
        action: {
          label: t('nav.queue'),
          run: () => goTo({ name: 'Queue' }),
        },
      })
    })
  }

  function downloadByName(title, artist) {
    return whilePending(title, async () => {
      const query = [artist, title].filter(Boolean).join(' ')
      const { data } = await API.searchAlbums(query)
      const matches = data.filter(
        (release) =>
          release.url &&
          normalize(release.name) === normalize(title) &&
          (release.artists || []).some(
            (name) => normalize(name) === normalize(artist)
          )
      )
      if (matches.length === 1) {
        await downloadAlbum(matches[0].url)
      } else {
        await goTo({ name: 'Search', params: { query } })
      }
    })
  }

  return { pendingAlbums, downloadAlbum, downloadByName }
}
