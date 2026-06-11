<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold">API Keys</h2>
      <n-button type="primary" @click="showCreate = true">Create Key</n-button>
    </div>

    <n-data-table :columns="columns" :data="keys" :loading="loading" :pagination="{ pageSize: 20 }" />

    <!-- Create Modal -->
    <n-modal v-model:show="showCreate" title="Create API Key">
      <n-card style="width: 500px" :bordered="false">
        <n-form :model="newKey" label-placement="top">
          <n-form-item label="Key Name">
            <n-input v-model:value="newKey.keyName" placeholder="My API Key" />
          </n-form-item>
        </n-form>
        <template #footer>
          <n-button type="primary" :loading="creating" @click="createKey">Create</n-button>
        </template>
      </n-card>
    </n-modal>

    <!-- Show created key -->
    <n-modal v-model:show="showCreated" title="API Key Created" :mask-closable="false">
      <n-card style="width: 540px" :bordered="false">
        <n-alert type="warning" class="mb-4">
          Store this key securely. <strong>It will not be shown again.</strong>
        </n-alert>
        <n-input-group>
          <n-input :value="createdKey" readonly />
          <n-button type="primary" @click="copyKey">Copy</n-button>
        </n-input-group>
        <div class="mt-2 text-xs text-gray-400">
          Prefix: {{ createdPrefix }}
        </div>
        <template #footer>
          <n-button @click="showCreated = false">Done</n-button>
        </template>
      </n-card>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, h, onMounted } from 'vue'
import { NButton, NTag, useMessage } from 'naive-ui'
import { api } from '../api/client'

const message = useMessage()
const keys = ref<any[]>([])
const loading = ref(false)
const showCreate = ref(false)
const showCreated = ref(false)
const creating = ref(false)
const createdKey = ref('')
const createdPrefix = ref('')
const newKey = reactive({ keyName: '' })

const columns = [
  { title: 'Name', key: 'keyName', width: 200 },
  { title: 'Prefix', key: 'keyPrefix', width: 160 },
  {
    title: 'Status', key: 'status', width: 100,
    render: (row: any) => h(NTag, { type: row.status === 'ACTIVE' ? 'success' : 'error' }, () => row.status),
  },
  { title: 'Created', key: 'createTime', width: 180 },
  {
    title: 'Actions', key: 'actions', width: 120,
    render: (row: any) => h(NButton, {
      size: 'small', type: 'error', secondary: true,
      disabled: row.status !== 'ACTIVE',
      onClick: () => disableKey(row.id),
    }, () => 'Disable'),
  },
]

onMounted(() => fetchKeys())

async function fetchKeys() {
  loading.value = true
  try {
    const res = await api.get('/api/api-keys')
    keys.value = res.data.data?.records || []
  } finally {
    loading.value = false
  }
}

async function createKey() {
  creating.value = true
  try {
    const res = await api.post('/api/api-keys', { keyName: newKey.keyName })
    createdKey.value = res.data.data.rawKey
    createdPrefix.value = res.data.data.prefix
    showCreate.value = false
    showCreated.value = true
    newKey.keyName = ''
    fetchKeys()
  } catch (e: any) {
    message.error(e.response?.data?.message || 'Failed to create key')
  } finally {
    creating.value = false
  }
}

async function disableKey(id: number) {
  try {
    await api.put(`/api/api-keys/${id}/disable`)
    message.success('Key disabled')
    fetchKeys()
  } catch (e: any) {
    message.error('Failed to disable key')
  }
}

function copyKey() {
  navigator.clipboard.writeText(createdKey.value)
  message.success('Key copied to clipboard')
}
</script>
