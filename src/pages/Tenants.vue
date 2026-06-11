<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold">Tenants</h2>
      <n-button type="primary" @click="openCreate">Add Tenant</n-button>
    </div>

    <n-data-table :columns="columns" :data="tenants" :loading="loading" :pagination="{ pageSize: 20 }" />

    <n-modal v-model:show="showModal" :title="editing ? 'Edit Tenant' : 'Add Tenant'">
      <n-card style="width: 480px" :bordered="false">
        <n-form :model="form" label-placement="top">
          <n-form-item label="Tenant Name" required>
            <n-input v-model:value="form.tenantName" placeholder="Tenant name" />
          </n-form-item>
          <n-form-item label="Tenant Code" required>
            <n-input v-model:value="form.tenantCode" placeholder="Unique code" />
          </n-form-item>
          <n-form-item label="Contact Email">
            <n-input v-model:value="form.contactEmail" />
          </n-form-item>
          <n-form-item label="Max Users">
            <n-input-number v-model:value="form.maxUsers" :min="1" :max="10000" />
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
const tenants = ref<any[]>([])
const loading = ref(false)
const showModal = ref(false)
const editing = ref(false)
const editId = ref<number | null>(null)

const form = reactive({
  tenantName: '',
  tenantCode: '',
  contactEmail: '',
  maxUsers: 100,
})

const columns = [
  { title: 'Name', key: 'tenantName' },
  { title: 'Code', key: 'tenantCode', width: 140 },
  { title: 'Contact', key: 'contactEmail', width: 200 },
  { title: 'Max Users', key: 'maxUsers', width: 100 },
  {
    title: 'Status', key: 'status', width: 100,
    render: (row: any) => h(NTag, {
      type: row.status === 'ACTIVE' ? 'success' : row.status === 'DISABLED' ? 'error' : 'default',
    }, () => row.status),
  },
  {
    title: 'Actions', key: 'actions', width: 200,
    render: (row: any) => [
      h(NButton, { size: 'small', onClick: () => editTenant(row), style: { marginRight: '8px' } }, () => 'Edit'),
      row.status === 'ACTIVE'
        ? h(NButton, { size: 'small', type: 'error', onClick: () => toggleTenant(row.id, 'disable') }, () => 'Disable')
        : h(NButton, { size: 'small', type: 'success', onClick: () => toggleTenant(row.id, 'enable') }, () => 'Enable'),
    ],
  },
]

onMounted(() => fetchTenants())

async function fetchTenants() {
  loading.value = true
  try {
    const res = await api.get('/api/tenants')
    tenants.value = res.data.data || []
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = false
  editId.value = null
  Object.assign(form, { tenantName: '', tenantCode: '', contactEmail: '', maxUsers: 100 })
  showModal.value = true
}

function editTenant(row: any) {
  editing.value = true
  editId.value = row.id
  Object.assign(form, row)
  showModal.value = true
}

async function save() {
  try {
    if (editing.value && editId.value) {
      await api.put(`/api/tenants/${editId.value}`, form)
    } else {
      await api.post('/api/tenants', form)
    }
    message.success(editing.value ? 'Updated' : 'Created')
    showModal.value = false
    fetchTenants()
  } catch (e: any) {
    message.error('Failed to save')
  }
}

async function toggleTenant(id: number, action: string) {
  await api.put(`/api/tenants/${id}/${action}`)
  message.success(action === 'disable' ? 'Tenant disabled' : 'Tenant enabled')
  fetchTenants()
}
</script>
