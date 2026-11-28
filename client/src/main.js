import { createApp } from 'vue'
import App from './App.vue'
import './assets/style.css'
import '@fortawesome/fontawesome-free/js/all'

import { createRouter, createWebHistory } from 'vue-router'
import About from './components/About.vue'
import Leaderboard from './components/Leaderboard.vue'

const router  = createRouter({
    routes: [
        {path: "/about", component: About, meta: { showFullPage: true }},
        {path: "/leaderboard", component: Leaderboard,  meta: { showFullPage: true }},
    ],
    history: createWebHistory()
});

createApp(App).use(router).mount('#app')
