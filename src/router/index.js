import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../modules/landing/views/HomeView.vue')
        },
        {
            path: '/services',
            name: 'services',
            component: () => import('../modules/landing/views/ServicesView.vue')
        },
        {
            path: '/a-propos',
            name: 'about',
            component: () => import('../modules/landing/views/AboutView.vue')
        },
        {
            path: '/contact',
            name: 'contact',
            component: () => import('../modules/landing/views/ContactView.vue')
        }
    ],
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router
