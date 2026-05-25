import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const savedTheme = window.localStorage.getItem('portfolio-theme')
document.documentElement.dataset.theme = savedTheme === 'light' ? 'light' : 'dark'
document.documentElement.style.colorScheme = savedTheme === 'light' ? 'light' : 'dark'

createApp(App).mount('#app')
