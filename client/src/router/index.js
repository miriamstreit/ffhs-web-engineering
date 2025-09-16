import { createRouter, createWebHistory } from 'vue-router'
import DemoView from '@/views/DemoView.vue'
import StartView from '@/views/StartView.vue'
import GameView from '@/views/GameView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'start',
            component: StartView
        },
        {
            path: '/demo',
            name: 'demo',
            component: DemoView
        },
        {
            path: '/game',
            name: 'game',
            component: GameView
        }
    ]
})

export default router
