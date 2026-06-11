<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold">Providers</h2>
      <n-button type="primary" @click="showModal = true">Add Provider</n-button>
    </div>

    <n-data-table :columns="columns" :data="providers" :loading="loading" :pagination="{ pageSize: 20 }" />

    <n-modal v-model:show="showModal" :title="editing ? 'Edit Provider' : 'Add Provider'">
      <n-card style="width: 520px" :bordered="false">
        <n-form :model="form" label-placement="top">
          <n-form-item label="Provider Name" required>
            <n-input v-model:value="form.providerName" placeholder="e.g., openai" />
          </n-form-item>
          <n-form-item label="Provider Type" required>
            <n-select v-model:value="form.providerType" :options="providerTypes" />
          </n-form-item>
          <n-form-item label="Display Name">
            <n-input v-model:value="form.displayName" placeholder="e.g., OpenAI" />
          </n-form-item>
        </n-form>
        <template #footer>
          <n-button type="primary" @click="saveProvider">Save</n-button>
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
const providers = ref<any[]>([])
const loading = ref(false)
const showModal = ref(false)
const editing = ref(false)
const editId = ref<number | null>(null)

const providerTypes = [
  { label: 'OpenAI', value: 'OPENAI' },
  { label: 'Anthropic', value: 'ANTHROPIC' },
  { label: 'DeepSeek', value: 'DEEPSEEK' },
  { label: 'OpenRouter', value: 'OPENROUTER' },
  { label: 'Gemini', value: 'GEMINI' },
  { label: 'Custom', value: 'CUSTOM' },
]

const form = reactive({
  providerName: '',
  providerType: 'OPENAI' as string,
  displayName: '',
  ownerType: 'PLATFORM',
  enabled: true,
})

const columns = [
  { title: 'Name', key: 'providerName' },
  { title: 'Type', key: 'providerType', width: 120 },
  { title: 'Display', key: 'displayName' },
  { title: 'Status', key: 'enabled', width: 100, render: (row: any) => row.enabled ? 'Active' : 'Disabled' },
  {
    title: 'Actions', key: 'actions', width: 160,
    render: (row: any) => [
      h(NButton, { size: 'small', onClick: () => editProvider(row), style: { marginRight: '8px' } }, () => 'Edit'),
      h(NButton, { size: 'small', type: 'error', onClick: () => deleteProvider(row.id) }, () => 'Disable'),
    ],
  },
]

onMounted(() => fetchProviders())

async function fetchProviders() {
  loading.value = true
  try {
    const res = await api.get('/api/providers')
    providers.value = res.data.data || []
  } finally {
    loading.value = false
  }
}

function editProvider(row: any) {
  editing.value = true
  editId.value = row.id
  Object.assign(form, {
    providerName: row.providerName,
    providerType: row.providerType,
    displayName: row.displayName,
  })
  showModal.value = true
}

async function saveProvider() {
  try {
    if (editing.value && editId.value) {
      await api.put(`/api/providers/${editId.value}`, form)
    } else {
      await api.post('/api/providers', form)
    }
    message.success(editing.value ? 'Updated' : 'Created')
    showModal.value = false
    editing.value = false
    editId.value = null
    Object.assign(form, { providerName: '', providerType: 'OPENAI', displayName: '' })
    fetchProviders()
  } catch (e: any) {
    message.error('Failed to save')
  }
}

async function deleteProvider(id: number) {
  await api.delete(`/api/providers/${id}`)
  message.success('Disabled')
  fetchProviders()
}
</script>
