<template>
  <div class="flex gap-4 h-[calc(100vh-120px)]">
    <!-- Left panel: Request -->
    <div class="w-1/2 flex flex-col gap-2">
      <div class="flex items-center gap-3 mb-2">
        <n-select v-model:value="protocol" :options="protocolOpts" style="width: 120px" />
        <n-select v-model:value="model" :options="modelOpts" style="width: 180px" />
        <n-switch v-model:value="stream" />
        <span class="text-xs text-gray-400 ml-1">Stream</span>
      </div>

      <n-tabs type="segment">
        <n-tab-pane name="json" tab="JSON">
          <n-input
            v-model:value="requestBody"
            type="textarea"
            :autosize="{ minRows: 12, maxRows: 30 }"
            class="font-mono text-sm"
          />
        </n-tab-pane>
        <n-tab-pane name="curl" tab="cURL">
          <n-input
            :value="curlCommand"
            type="textarea"
            readonly
            :rows="8"
            class="font-mono text-xs"
          />
        </n-tab-pane>
      </n-tabs>

      <div class="flex gap-2">
        <n-button type="primary" :loading="sending" @click="sendRequest">Send</n-button>
        <n-button @click="copyJson">Copy JSON</n-button>
        <n-button @click="copyCurl">Copy cURL</n-button>
      </div>
    </div>

    <!-- Right panel: Response -->
    <div class="w-1/2 flex flex-col">
      <div class="flex items-center gap-3 mb-2">
        <span class="text-sm text-gray-400">Response</span>
        <n-tag v-if="statusCode" :type="statusCode < 400 ? 'success' : 'error'" size="small">
          {{ statusCode }}
        </n-tag>
        <n-tag v-if="latency" size="small" type="info">{{ latency }}ms</n-tag>
        <n-tag v-if="usageTokens" size="small" type="info">{{ usageTokens }}</n-tag>
      </div>

      <div class="flex-1 border rounded-lg overflow-auto p-4 bg-zinc-900/50">
        <pre v-if="responseText" class="text-sm whitespace-pre-wrap font-mono">{{ responseText }}</pre>
        <div v-else class="flex items-center justify-center h-full text-gray-500 text-sm">
          Send a request to see the response
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMessage } from 'naive-ui'
import { api } from '../api/client'

const message = useMessage()
const protocol = ref('openai')
const model = ref('gpt-4o-mini')
const stream = ref(false)
const sending = ref(false)
const responseText = ref('')
const statusCode = ref<number | null>(null)
const latency = ref<number | null>(null)
const usageTokens = ref<string | null>(null)

const protocolOpts = [
  { label: 'OpenAI', value: 'openai' },
  { label: 'Anthropic', value: 'anthropic' },
]

const modelOpts = [
  { label: 'GPT-4o', value: 'gpt-4o' },
  { label: 'GPT-4o Mini', value: 'gpt-4o-mini' },
  { label: 'Claude Sonnet 4', value: 'claude-sonnet-4-20250514' },
]

const defaultBody = computed(() => {
  if (protocol.value === 'anthropic') {
    return JSON.stringify({
      model: model.value,
      max_tokens: 1024,
      messages: [{ role: 'user', content: 'Hello, introduce yourself briefly.' }],
      stream: stream.value,
    }, null, 2)
  }
  return JSON.stringify({
    model: model.value,
    messages: [{ role: 'user', content: 'Hello, introduce yourself briefly.' }],
    stream: stream.value,
    temperature: 0.7,
  }, null, 2)
})

const requestBody = ref(defaultBody.value)

const endpoint = computed(() => {
  if (protocol.value === 'anthropic') return '/v1/messages'
  return '/v1/chat/completions'
})

const curlCommand = computed(() => {
  const token = localStorage.getItem('token') || 'sk-your-key'
  const body = requestBody.value.replace(/\n/g, '\\n').replace(/"/g, '\\"')
  return `curl -X POST "${window.location.origin}${endpoint.value}" \\\n  -H "Authorization: Bearer ${token}" \\\n  -H "Content-Type: application/json" \\\n  -d "${body}"`
})

async function sendRequest() {
  sending.value = true
  responseText.value = ''
  statusCode.value = null
  latency.value = null
  usageTokens.value = null

  const start = Date.now()

  try {
    const res = await api.post(endpoint.value, JSON.parse(requestBody.value), {
      validateStatus: () => true,
    })
    latency.value = Date.now() - start
    statusCode.value = res.status
    if (res.data?.usage) {
      usageTokens.value = `in:${res.data.usage.prompt_tokens || 0} out:${res.data.usage.completion_tokens || 0}`
    }
    responseText.value = JSON.stringify(res.data, null, 2)
  } catch (e: any) {
    latency.value = Date.now() - start
    statusCode.value = e.response?.status || 0
    responseText.value = JSON.stringify(e.response?.data || { error: e.message }, null, 2)
  } finally {
    sending.value = false
  }
}

function copyJson() {
  navigator.clipboard.writeText(requestBody.value)
  message.success('JSON copied')
}

function copyCurl() {
  navigator.clipboard.writeText(curlCommand.value)
  message.success('cURL copied')
}
</script>
