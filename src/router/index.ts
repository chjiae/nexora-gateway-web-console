import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../pages/Login.vue'),
      meta: { guest: true },
    },
    {
      path: '/',
      component: () => import('../layouts/MainLayout.vue'),
      children: [
        {
          path: '',
          redirect: '/dashboard',
        },
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('../pages/Dashboard.vue'),
          meta: { title: 'Overview' },
        },
        {
          path: 'providers',
          name: 'Providers',
          component: () => import('../pages/Providers.vue'),
          meta: { title: 'Providers' },
        },
        {
          path: 'endpoints',
          name: 'Endpoints',
          component: () => import('../pages/Endpoints.vue'),
          meta: { title: 'Endpoints' },
        },
        {
          path: 'routes',
          name: 'Routes',
          component: () => import('../pages/Routes.vue'),
          meta: { title: 'Model Routes' },
        },
        {
          path: 'api-keys',
          name: 'ApiKeys',
          component: () => import('../pages/ApiKeys.vue'),
          meta: { title: 'API Keys' },
        },
        {
          path: 'tenants',
          name: 'Tenants',
          component: () => import('../pages/Tenants.vue'),
          meta: { title: 'Tenants' },
        },
        {
          path: 'chat',
          name: 'Chat',
          component: () => import('../pages/Chat.vue'),
          meta: { title: 'Chat' },
        },
        {
          path: 'playground',
          name: 'Playground',
          component: () => import('../pages/Playground.vue'),
          meta: { title: 'Playground' },
        },
        {
          path: 'endpoint-test',
          name: 'EndpointTest',
          component: () => import('../pages/EndpointTest.vue'),
          meta: { title: 'Endpoint Test' },
        },
      ],
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.guest) {
    if (auth.isLoggedIn) return next('/')
    return next()
  }
  if (!auth.isLoggedIn) return next('/login')
  next()
})

export default router
