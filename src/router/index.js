import App from '@/App.vue'

import { createWebHistory, createRouter } from 'vue-router'
import HomeView from '@/components/HomeView.vue'
import LoginView from '@/components/LoginView.vue'
import RegisterView from '@/components/RegisterView.vue'
import ConfirmationEmailView from '@/components/ConfirmationEmailView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/login',
        name: 'login',
        component: LoginView
    },
    {
        path: '/register',
        name: 'register',
        component: RegisterView
    },
    {
        path: '/confirm-email',
        name: 'confirm-email',
        component: ConfirmationEmailView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router