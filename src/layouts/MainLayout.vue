<template>
  <n-layout has-sider class="h-screen">
    <n-layout-sider
      bordered
      collapse-mode="width"
      :collapsed-width="64"
      :width="240"
      :collapsed="collapsed"
      show-trigger
      @collapse="collapsed = true"
      @expand="collapsed = false"
    >
      <div class="flex items-center gap-2 px-4 py-4">
        <n-icon size="24" color="#6366f1">
          <IconActivity />
        </n-icon>
        <span v-if="!collapsed" class="text-base font-semibold whitespace-nowrap">
          Nexora Gateway
        </span>
      </div>

      <n-menu
        :collapsed="collapsed"
        :value="currentRoute"
        :options="menuOptions"
        @update:value="navigate"
      />
    </n-layout-sider>

    <n-layout>
      <n-layout-header bordered class="h-14 flex items-center justify-between px-6">
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-400">{{ route.meta.title || '' }}</span>
        </div>
        <div class="flex items-center gap-3">
          <n-dropdown :options="userOptions" @select="handleUserAction">
            <n-button text>
              <span class="text-sm">{{ auth.user?.username || 'User' }}</span>
              <n-icon size="18" class="ml-1"><IconChevronDown /></n-icon>
            </n-button>
          </n-dropdown>
        </div>
      </n-layout-header>

      <n-layout-content class="p-6">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup lang="ts">
import { h, ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { NIcon } from 'naive-ui'
import { useAuthStore } from '../stores/auth'
import {
  IconLayoutDashboard, IconServer, IconPlugConnected, IconRoute,
  IconKey, IconBuilding, IconMessageCircle, IconCode, IconActivity,
  IconChevronDown, IconLogout, IconFlask,
} from '@tabler/icons-vue'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const collapsed = ref(false)

const currentRoute = computed(() => route.path)

function renderIcon(icon: any) {
  return () => h(NIcon, null, { default: () => h(icon) })
}

const menuOptions = computed(() => [
  { label: 'Overview', key: '/dashboard', icon: renderIcon(IconLayoutDashboard) },
  { label: 'Chat', key: '/chat', icon: renderIcon(IconMessageCircle) },
  { label: 'Playground', key: '/playground', icon: renderIcon(IconCode) },
  { label: 'Endpoint Test', key: '/endpoint-test', icon: renderIcon(IconFlask) },
  { label: 'API Keys', key: '/api-keys', icon: renderIcon(IconKey) },
  ...(auth.user?.roles?.some((r: string) => r.includes('PLATFORM') || r.includes('TENANT'))
    ? [
        { label: 'Providers', key: '/providers', icon: renderIcon(IconServer) },
        { label: 'Endpoints', key: '/endpoints', icon: renderIcon(IconPlugConnected) },
        { label: 'Model Routes', key: '/routes', icon: renderIcon(IconRoute) },
      ]
    : []),
  ...(auth.user?.roles?.some((r: string) => r.includes('PLATFORM_SUPER'))
    ? [
        { label: 'Tenants', key: '/tenants', icon: renderIcon(IconBuilding) },
      ]
    : []),
])

const userOptions = [
  { label: 'Logout', key: 'logout', icon: renderIcon(IconLogout) },
]

function navigate(key: string) {
  router.push(key)
}

function handleUserAction(key: string) {
  if (key === 'logout') {
    auth.logout()
    router.push('/login')
  }
}
</script>
