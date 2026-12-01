import './index.css'
import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import { createPinia } from 'pinia'
import dayjs from '@/utils/dayjs'
import { createDialog } from '@/utils/dialogs'
import translationPlugin from './translation'
import { usersStore } from './stores/user'
import { initSocket } from './socket'
import { FrappeUI, setConfig, frappeRequest } from 'frappe-ui'
import { registerDirectives } from './directives'
import { dedupeToasts } from '@/utils/toastDedupe'

let pinia = createPinia()
let app = createApp(App)
setConfig('resourceFetcher', frappeRequest)
dedupeToasts()
setConfig('maxFileSize', window.max_file_size)

app.use(FrappeUI)
app.use(pinia)
app.use(router)
app.use(translationPlugin)
registerDirectives(app)
app.provide('$dayjs', dayjs)
app.provide('$socket', initSocket())
app.mount('#app')

const { userResource, allUsers } = usersStore()
app.provide('$user', userResource)
app.provide('$allUsers', allUsers)

app.config.globalProperties.$user = userResource
app.config.globalProperties.$dialog = createDialog
