import { createApp } from 'vue'
import DetachedVideo from './components/player/DetachedVideo.vue'
import { localeReady } from './i18n'
import './index.css'

localeReady.finally(() => createApp(DetachedVideo).mount('#app'))
