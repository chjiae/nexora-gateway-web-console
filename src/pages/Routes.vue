<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold">Model Routes</h2>
      <n-button type="primary" @click="openCreate">Add Route</n-button>
    </div>

    <n-data-table :columns="columns" :data="routes" :loading="loading" :pagination="{ pageSize: 20 }" />

    <n-modal v-model:show="showModal" :title="editing ? 'Edit Route' : 'Add Route'">
      <n-card style="width: 560px" :bordered="false">
        <n-form :model="form" label-placement="top">
          <n-form-item label="Model Alias" required>
            <n-input v-model:value="form.modelAlias" placeholder="e.g., gpt-4o" />
          </n-form-item>
          <n-form-item label="Provider">
            <n-select v-model:value="form.providerId" :options="providerOpts" />
          </n-form-item>
          <n-form-item label="Endpoint">
            <n-select v-model:value="form.endpointId" :options="endpointOpts" />
          </n-form-item>
          <n-form-item label="Upstream Model" required>
            <n-input v-model:value="form.upstreamModel" placeholder="e.g., gpt-4o" />
          </n-form-item>
          <n-form-item label="Upstream Protocol" required>
            <n-select v-model:value="form.upstreamProtocol" :options="protocolOpts" />
          </n-form-item>
          <n-form-item label="Priority">
            <n-input-number v-model:value="form.priority" :min="1" :max="1000" />
          </n-form-item>
          <n-form-item label="Support Stream">
            <n-switch v-model:value="form.supportStream" />
          </n-form-item>
          <n-form-item label="Support Tools">
            <n-switch v-model:value="form.supportTools" />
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
import { NButton, useMessage } from 'naive-ui'
import { api } from '../api/client'

const message = useMessage()
const routes = ref<any[]>([])
const loading = ref(false)
const showModal = ref(false)
const editing = ref(false)
const editId = ref<number | null>(null)

const protocolOpts = [
  { label: 'OpenAI', value: 'OPENAI' },
  { label: 'Anthropic', value: 'ANTHROPIC' },
]

const providerOpts = ref<{ label: string; value: number }[]>([])
const endpointOpts = ref<{ label: string; value: number }[]>([])

const form = reactive({
  modelAlias: '',
  providerId: null as number | null,
  endpointId: null as number | null,
  upstreamModel: '',
  upstreamProtocol: 'OPENAI' as string,
  priority: 100,
  weight: 100,
  supportStream: true,
  supportTools: false,
  supportVision: false,
  clientProtocolSupport: '["OPENAI"]',
  ownerType: 'PLATFORM',
  enabled: true,
})

const columns = [
  { title: 'Model Alias', key: 'modelAlias' },
  { title: 'Upstream Model', key: 'upstreamModel' },
  { title: 'Protocol', key: 'upstreamProtocol', width: 110 },
  { title: 'Priority', key: 'priority', width: 80 },
  { title: 'Stream', key: 'supportStream', width: 80, render: (r: any) => r.supportStream ? 'Yes' : 'No' },
  {
    title: 'Actions', key: 'actions', width: 160,
    render: (row: any) => [
      h(NButton, { size: 'small', onClick: () => editRoute(row), style: { marginRight: '8px' } }, () => 'Edit'),
      h(NButton, { size: 'small', type: 'error', onClick: () => deleteRoute(row.id) }, () => 'Disable'),
    ],
  },
]

onMounted(async () => {
  await Promise.all([fetchProviders(), fetchEndpoints()])
  fetchRoutes()
})

async function fetchProviders() {
  const res = await api.get('/api/providers')
  providerOpts.value = (res.data.data || []).map((p: any) => ({ label: p.providerName, value: p.id }))
}

async function fetchEndpoints() {
  const res = await api.get('/api/endpoints')
  endpointOpts.value = (res.data.data || []).map((e: any) => ({ label: `${e.endpointName} (${e.baseUrl})`, value: e.id }))
}

async function fetchRoutes() {
  loading.value = true
  try {
    const res = await api.get('/api/routes')
    routes.value = res.data.data || []
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = false
  editId.value = null
  Object.assign(form, {
    modelAlias: '', providerId: null, endpointId: null,
    upstreamModel: '', upstreamProtocol: 'OPENAI', priority: 100,
  })
  showModal.value = true
}

function editRoute(row: any) {
  editing.value = true
  editId.value = row.id
  Object.assign(form, row)
  showModal.value = true
}

async function save() {
  try {
    if (editing.value && editId.value) {
      await api.put(`/api/routes/${editId.value}`, form)
    } else {
      await api.post('/api/routes', form)
    }
    message.success(editing.value ? 'Updated' : 'Created')
    showModal.value = false
    fetchRoutes()
  } catch (e: any) {
    message.error('Failed to save')
  }
}

async function deleteRoute(id: number) {
  await api.delete(`/api/routes/${id}`)
  message.success('Disabled')
  fetchRoutes()
}
</script>
