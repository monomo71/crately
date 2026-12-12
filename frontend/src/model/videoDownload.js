import { reactive } from 'vue'
import { useI18n } from '/src/i18n'
import API from '/src/model/api'
import { libraryOnly } from '/src/model/musicPolicy'
import { forgetMusicVideos } from '/src/model/musicVideo'
import { useUi } from '/src/model/ui'
import { hasSavedVideo, markSavedVideo } from '/src/model/videoAvailability'

const pending = reactive(new Set())

export function useVideoDownload() {
  const { t } = useI18n()
  const ui = useUi()

  async function download(file) {
    if (pending.has(file)) return
    pending.add(file)
    ui.toast(t('player.findVideoProgress'))
    try {
      const { data } = await API.downloadMusicVideo(file)
      if (data.status === 'saved') {
        markSavedVideo(file)
        forgetMusicVideos()
        ui.toast(t('player.videoSaved'), { kind: 'success' })
      } else {
        ui.toast(t('player.videoNotFound'))
      }
    } catch {
      ui.toast(t('toast.actionFailed'), { kind: 'error' })
    } finally {
      pending.delete(file)
    }
  }

  return function videoDownloadItem(track) {
    const file = track?.file
    return {
      label: t('player.findVideo'),
      icon: 'video',
      hidden: !file || track.isPodcast || libraryOnly.value || hasSavedVideo(file),
      disabled: pending.has(file),
      action: () => download(file),
    }
  }
}
