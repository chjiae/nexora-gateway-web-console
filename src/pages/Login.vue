<template>
  <div class="min-h-screen flex items-center justify-center bg-zinc-950">
    <n-card class="w-full max-w-md" :bordered="true">
      <div class="text-center mb-6">
        <h1 class="text-2xl font-bold">Nexora Gateway</h1>
        <p class="text-gray-400 mt-1 text-sm">Multi-tenant AI API Gateway</p>
      </div>

      <n-form ref="formRef" :model="form" :rules="rules" label-placement="top">
        <n-form-item label="Username" path="username">
          <n-input v-model:value="form.username" placeholder="Enter username" size="large" />
        </n-form-item>
        <n-form-item label="Password" path="password">
          <n-input
            v-model:value="form.password"
            type="password"
            placeholder="Enter password"
            size="large"
            @keyup.enter="handleLogin"
          />
        </n-form-item>
      </n-form>

      <n-button
        type="primary"
        block
        size="large"
        :loading="loading"
        @click="handleLogin"
      >
        Sign In
      </n-button>
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useMessage } from 'naive-ui'

const router = useRouter()
const auth = useAuthStore()
const message = useMessage()
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
})

const rules = {
  username: [{ required: true, message: 'Username is required' }],
  password: [{ required: true, message: 'Password is required' }],
}

async function handleLogin() {
  loading.value = true
  try {
    await auth.login(form.username, form.password)
    await auth.fetchUser()
    message.success('Login successful')
    router.push('/')
  } catch (e: any) {
    message.error(e.response?.data?.message || 'Login failed')
  } finally {
    loading.value = false
  }
}
</script>
