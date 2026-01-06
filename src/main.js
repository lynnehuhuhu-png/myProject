import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import '@/assets/main.scss'

const app = createApp(App)
console.log(123)

app.use(createPinia())
app.use(router)

app.mount('#app')
