// main.ts: entry point aplikasi Vue.
// Di sini kita membuat instance Vue app, mendaftarkan Pinia (state management)
// dan Vue Router, lalu me-mount ke elemen #app di index.html.
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
