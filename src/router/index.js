import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'welcome',
      component: () => import('../views/WelcomeView.vue')
    },
    {
      path: '/signup',
      name: 'signup',
      component: () => import('../views/SignUpView.vue')
    },
    {
      path: '/signin',
      name: 'signin',
      component: () => import('../views/SignIn.vue')
    },
    {
      path: '/home',
      name: 'home',
      component: () => import('../views/MainForecastView.vue')
    },
    {
      path: '/forecast',
      name: 'forecast',
      component: () => import('../views/ForecastListView.vue')
    },
    {
      path: '/ai',
      name: 'ai-chat',
      component: () => import('../views/ChatbotView.vue')
    },
    {
      path: '/history',
      name: 'history',
      component: () => import('../views/HistoryView.vue')
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/ProfileSettingsView.vue')
    },
    {
      path: '/settings/info',
      name: 'settings-info',
      component: () => import('../views/EditProfileView.vue')
    },
    {
      path: '/settings/password',
      name: 'settings-password',
      component: () => import('../views/ChangePasswordView.vue')
    },
    {
      path: '/settings/payment',
      name: 'settings-payment',
      component: () => import('../views/PaymentMethodsView.vue')
    },
    {
      path: '/settings/general',
      name: 'settings-general',
      component: () => import('../views/GeneralSettingsView.vue')
    }
  ]
})

// Public routes that don't require authentication
const publicRoutes = ['welcome', 'signin', 'signup']

router.beforeEach((to, from) => {
  const token = localStorage.getItem('access_token')

  // 1. If hitting a public route
  if (publicRoutes.includes(to.name)) {
    // If already logged in, redirect to home
    if (token) return { name: 'home' }
    return true // Allow
  }

  // 2. If hitting a private route without token
  if (!token) {
    return { name: 'welcome' }
  }

  return true // Allow
})

export default router
