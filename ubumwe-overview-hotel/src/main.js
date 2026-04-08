import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Optional: import global CSS
import './assets/main.css'

const app = createApp(App)

// use Vue Router
app.use(router)

// mount app
app.mount('#app')