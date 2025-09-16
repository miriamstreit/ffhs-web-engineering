import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

import App from './App.vue'
import router from './router'

// import translations
import de from './locales/de.json'
import en from './locales/en.json'

// configure i18n
const i18n = createI18n({
    locale: 'de',
    fallbackLocale: 'en',
    messages: { de, en },
    legacy: false
})

const vuetify = createVuetify({
    components,
    directives
})

const app = createApp(App)

app.use(vuetify)
app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
