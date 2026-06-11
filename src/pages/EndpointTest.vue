<template>
  <div>
    <h2 class="text-xl font-semibold mb-6">Endpoint Test</h2>

    <div class="flex gap-6 mb-6">
      <n-select v-model:value="selectedEndpoint" :options="endpointOpts" style="width: 280px" placeholder="Select endpoint"
        @update:value="onEndpointChange" />
      <n-select v-model:value="testProtocol" :options="protocolOpts" style="width: 140px" />
      <n-select v-model:value="testOperation" :options="operationOpts" style="width: 160px" />
      <n-button type="primary" :loading="testing" @click="testConnectivity">Test Connectivity</n-button>
      <n-button :loading="testingModels" @click="testModels">List Models</n-button>
    </div>

    <n-grid :cols="2" :x-gap="16" :y-gap="16">
      <n-grid-item>
        <n-card title="Request" size="small">
          <div class="text-xs text-gray-400 mb-1">URL</div>
          <div class="font-mono text-sm break-all mb-3">{{ testUrl }}</div>
          <div class="text-xs text-gray-400 mb-1">Protocol</div>
          <div class="text-sm mb-3">{{ testProtocol }}</div>
          <div class="text-xs text-gray-400 mb-1">Operation</div>
          <div class="text-sm">{{ testOperation }}</div>
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card title="Response" size="small">
          <div class="flex items-center gap-2 mb-2">
            <n-tag v-if="testStatus !== null" :type="testStatus < 400 ? 'success' : 'error'" size="small">
              {{ testStatus }}
            </n-tag>
            <n-tag v-if="testLatency !== null" size="small" type="info">
              {{ testLatency }}ms
            </n-tag>
          </div>
          <pre v-if="testResponse" class="text-xs whitespace-pre-wrap font-mono max-h-96 overflow-auto">{{ testResponse }}</pre>
          <div v-else class="text-sm text-gray-500">Click a test button above</div>
        </n-card>
      </n-grid-item>
    </n-grid>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { api } from '../api/client'

const endpoints = ref<any[]>([])
const selectedEndpoint = ref<number | null>(null)
const testProtocol = ref('OPENAI')
const testOperation = ref('MODELS')
const testing = ref(false)
const testingModels = ref(false)
const testUrl = ref('')
const testStatus = ref<number | null>(null)
const testLatency = ref<number | null>(null)
const testResponse = ref('')

const protocolOpts = [
  { label: 'OpenAI', value: 'OPENAI' },
  { label: 'Anthropic', value: 'ANTHROPIC' },
]

const operationOpts = [
  { label: 'Models', value: 'MODELS' },
  { label: 'Chat Completions', value: 'CHAT_COMPLETIONS' },
  { label: 'Messages', value: 'MESSAGES' },
]

const endpointOpts = computed(() =>
  endpoints.value.map((e: any) => ({ label: `${e.endpointName} (${e.baseUrl})`, value: e.id }))
)

onMounted(async () => {
  const res = await api.get('/api/endpoints')
  endpoints.value = res.data.data || []
})

function onEndpointChange(id: number) {
  const ep = endpoints.value.find((e: any) => e.id === id)
  if (ep) {
    testUrl.value = ep.baseUrl
  }
}

async function testConnectivity() {
  if (!selectedEndpoint.value) return
  testing.value = true
  try {
    const res = await api.post(`/api/provider-endpoints/${selectedEndpoint.value}/test-connectivity`, {
      protocol: testProtocol.value,
    })
    const data = res.data.data
    testUrl.value = data.url
    testStatus.value = data.statusCode
    testLatency.value = data.latencyMs
    testResponse.value = JSON.stringify(data, null, 2)
  } catch (e: any) {
    testResponse.value = JSON.stringify(e.response?.data || { error: e.message }, null, 2)
  } finally {
    testing.value = false
  }
}

async function testModels() {
  if (!selectedEndpoint.value) return
  testingModels.value = true
  try {
    const res = await api.post(`/api/provider-endpoints/${selectedEndpoint.value}/test-models`, {
      protocol: testProtocol.value,
    })
    const data = res.data.data
    testUrl.value = data.url
    testStatus.value = data.statusCode
    testLatency.value = data.latencyMs
    testResponse.value = JSON.stringify(data, null, 2)
  } catch (e: any) {
    testResponse.value = JSON.stringify(e.response?.data || { error: e.message }, null, 2)
  } finally {
    testingModels.value = false
  }
}
</script>
