import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '../api/client'

interface UserInfo {
  userId: number
  username: string
  userType: string
  ownerType: string
  ownerTenantId: number | null
  roles: string[]
  permissions: string[]
}

interface MenuItem {
  code: string
  name: string
  path: string
  icon: string
  children?: MenuItem[]
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<UserInfo | null>(null)
  const menus = ref<MenuItem[]>([])

  const isLoggedIn = computed(() => !!token.value)

  async function login(username: string, password: string) {
    const res = await api.post('/api/auth/login', { username, password })
    token.value = res.data.data.token
    localStorage.setItem('token', token.value!)
    await fetchMenus()
  }

  async function fetchMenus() {
    const res = await api.get('/api/auth/menus')
    menus.value = res.data.data.menus
  }

  async function fetchUser() {
    const res = await api.get('/api/auth/me')
    user.value = res.data.data
  }

  function logout() {
    token.value = null
    user.value = null
    menus.value = []
    localStorage.removeItem('token')
  }

  return { token, user, menus, isLoggedIn, login, logout, fetchUser, fetchMenus }
})
