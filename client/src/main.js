import { createApp } from 'vue'
import App from './App.vue'
// Self-hosted fonts (bundled by webpack): no requests to Google Fonts at runtime.
import '@fontsource/courier-prime/400.css'
import '@fontsource/courier-prime/700.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import './assets/style.css'
import '@fortawesome/fontawesome-free/js/all'

import { createRouter, createWebHistory } from 'vue-router'
import QuizGame from './components/QuizGame.vue'
import About from './components/About.vue'

// The leaderboard route is hidden for now (Leaderboard.vue is kept for later).
const router  = createRouter({
    routes: [
        {path: "/", component: QuizGame},
        {path: "/about", component: About},
    ],
    history: createWebHistory()
});

createApp(App).use(router).mount('#app')
