<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold">Endpoints</h2>
      <n-button type="primary" @click="openCreate">Add Endpoint</n-button>
    </div>

    <n-data-table :columns="columns" :data="endpoints" :loading="loading" :pagination="{ pageSize: 20 }" />

    <n-modal v-model:show="showModal" :title="editing ? 'Edit Endpoint' : 'Add Endpoint'">
      <n-card style="width: 560px" :bordered="false">
        <n-form :model="form" label-placement="top">
          <n-form-item label="Provider" required>
            <n-select v-model:value="form.providerId" :options="providerOpts" />
          </n-form-item>
          <n-form-item label="Endpoint Name" required>
            <n-input v-model:value="form.endpointName" placeholder="e.g., openai-main" />
          </n-form-item>
          <n-form-item label="Base URL" required>
            <n-input v-model:value="form.baseUrl" placeholder="https://api.openai.com/v1" />
          </n-form-item>
          <n-form-item label="Supported Protocols" required>
            <n-select v-model:value="form.supportedProtocols" multiple :options="protocolOpts" />
          </n-form-item>
          <n-form-item label="API Key">
            <n-input v-model:value="form.apiKeyEncrypted" type="password" placeholder="Provider API key" />
          </n-form-item>
          <n-form-item label="Timeout (ms)">
            <n-input-number v-model:value="form.timeoutMs" :min="1000" :max="300000" />
          </n-form-item>
        </n-form>
        <template #footer>
          <n-button type="primary" @click="save">Save</n-button>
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
const endpoints = ref<any[]>([])
const providers = ref<any[]>([])
const loading = ref(false)
const showModal = ref(false)
const editing = ref(false)
const editId = ref<number | null>(null)

const protocolOpts = [
  { label: 'OpenAI', value: 'OPENAI' },
  { label: 'Anthropic', value: 'ANTHROPIC' },
]

const providerOpts = ref<{ label: string; value: number }[]>([])

const form = reactive({
  providerId: null as number | null,
  endpointName: '',
  baseUrl: '',
  supportedProtocols: ['OPENAI'] as string[],
  defaultProtocol: 'OPENAI',
  authType: 'API_KEY',
  apiKeyEncrypted: '',
  timeoutMs: 60000,
  ownerType: 'PLATFORM',
  enabled: true,
})

const columns = [
  { title: 'Name', key: 'endpointName' },
  { title: 'Base URL', key: 'baseUrl', ellipsis: { tooltip: true } },
  { title: 'Protocols', key: 'supportedProtocols', width: 150 },
  { title: 'Status', key: 'enabled', width: 100, render: (row: any) => row.enabled ? 'Active' : 'Disabled' },
  {
    title: 'Actions', key: 'actions', width: 160,
    render: (row: any) => [
      h(NButton, { size: 'small', onClick: () => editEndpoint(row), style: { marginRight: '8px' } }, () => 'Edit'),
      h(NButton, { size: 'small', type: 'error', onClick: () => deleteEndpoint(row.id) }, () => 'Disable'),
    ],
  },
]

onMounted(async () => {
  await fetchProviders()
  fetchEndpoints()
})

async function fetchProviders() {
  const res = await api.get('/api/providers')
  providers.value = res.data.data || []
  providerOpts.value = providers.value.map((p: any) => ({ label: p.providerName, value: p.id }))
}

async function fetchEndpoints() {
  loading.value = true
  try {
    const res = await api.get('/api/endpoints')
    endpoints.value = res.data.data || []
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = false
  editId.value = null
  Object.assign(form, {
    providerId: null, endpointName: '', baseUrl: '',
    supportedProtocols: ['OPENAI'], apiKeyEncrypted: '', timeoutMs: 60000,
  })
  showModal.value = true
}

function editEndpoint(row: any) {
  editing.value = true
  editId.value = row.id
  Object.assign(form, row)
  showModal.value = true
}

async function save() {
  try {
    if (editing.value && editId.value) {
      await api.put(`/api/endpoints/${editId.value}`, form)
    } else {
      await api.post('/api/endpoints', form)
    }
    message.success(editing.value ? 'Updated' : 'Created')
    showModal.value = false
    fetchEndpoints()
  } catch (e: any) {
    message.error('Failed to save')
  }
}

async function deleteEndpoint(id: number) {
  await api.delete(`/api/endpoints/${id}`)
  message.success('Disabled')
  fetchEndpoints()
}
</script>
