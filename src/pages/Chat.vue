<template>
  <div class="flex flex-col h-[calc(100vh-120px)]">
    <div class="flex items-center gap-4 mb-4">
      <n-select v-model:value="selectedModel" :options="modelOptions" style="width: 200px" placeholder="Select model" />
      <n-switch v-model:value="stream" />
        <span class="text-xs text-gray-400 ml-1">Stream</span>
      <n-button size="small" @click="newChat">New Chat</n-button>
    </div>

    <div ref="chatContainer" class="flex-1 overflow-y-auto border rounded-lg p-4 bg-zinc-900/50 mb-4">
      <div v-if="messages.length === 0" class="flex items-center justify-center h-full text-gray-500">
        <div class="text-center">
          <n-icon size="48"><MessageCircle /></n-icon>
          <p class="mt-2">Select a model and start chatting</p>
        </div>
      </div>

      <div v-for="(msg, i) in messages" :key="i" class="mb-4">
        <div class="text-xs mb-1" :class="msg.role === 'user' ? 'text-blue-400' : 'text-green-400'">
          {{ msg.role === 'user' ? 'You' : selectedModel || 'Assistant' }}
        </div>
        <div
          class="p-3 rounded-lg max-w-[85%] whitespace-pre-wrap"
          :class="msg.role === 'user'
            ? 'bg-blue-600/20 ml-auto'
            : 'bg-zinc-800 mr-auto'"
        >
          {{ msg.content }}
          <span v-if="msg.role === 'assistant' && streaming && i === messages.length - 1" class="animate-pulse">|</span>
        </div>
        <div v-if="msg.usage" class="text-xs text-gray-500 mt-1 ml-1">
          {{ msg.usage.input }} in / {{ msg.usage.output }} out | {{ msg.latency }}ms
        </div>
      </div>

      <div v-if="streaming && !messages.length" class="text-gray-400">Waiting for response...</div>
    </div>

    <div class="flex gap-2">
      <n-input
        v-model:value="input"
        type="textarea"
        placeholder="Type your message... (Shift+Enter for new line)"
        :autosize="{ minRows: 2, maxRows: 6 }"
        @keyup.enter.exact="send"
        :disabled="streaming"
      />
      <n-button type="primary" :loading="streaming" @click="send" class="h-auto">
        <template #icon><n-icon><Send /></n-icon></template>
      </n-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useMessage } from 'naive-ui'
import { IconMessageCircle, IconSend } from '@tabler/icons-vue'
import { api } from '../api/client'

const message = useMessage()
const chatContainer = ref<HTMLElement>()
const input = ref('')
const streaming = ref(false)
const stream = ref(true)
const selectedModel = ref('gpt-4o-mini')

const modelOptions = [
  { label: 'GPT-4o', value: 'gpt-4o' },
  { label: 'GPT-4o Mini', value: 'gpt-4o-mini' },
  { label: 'Claude Sonnet 4', value: 'claude-sonnet-4-20250514' },
]

interface ChatMessage {
  role: string
  content: string
  usage?: { input: number; output: number }
  latency?: number
}

const messages = ref<ChatMessage[]>([])

function newChat() {
  messages.value = []
}

async function send() {
  const text = input.value.trim()
  if (!text || streaming.value) return

  messages.value.push({ role: 'user', content: text })
  input.value = ''
  streaming.value = true

  messages.value.push({ role: 'assistant', content: '' })
  const assistantIdx = messages.value.length - 1

  if (stream.value) {
    await sendStream(text, assistantIdx)
  } else {
    await sendNonStream(text, assistantIdx)
  }

  streaming.value = false
  scrollToBottom()
}

async function sendNonStream(text: string, idx: number) {
  try {
    const res = await api.post('/v1/chat/completions', {
      model: selectedModel.value,
      messages: [{ role: 'user', content: text }],
      stream: false,
    })
    const choice = res.data?.choices?.[0]
    if (choice) {
      messages.value[idx].content = choice.message?.content || ''
      messages.value[idx].usage = {
        input: res.data.usage?.prompt_tokens || 0,
        output: res.data.usage?.completion_tokens || 0,
      }
    }
  } catch (e: any) {
    messages.value[idx].content = `Error: ${e.message}`
  }
}

async function sendStream(text: string, idx: number) {
  try {
    const response = await fetch('/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
      },
      body: JSON.stringify({
        model: selectedModel.value,
        messages: [{ role: 'user', content: text }],
        stream: true,
      }),
    })

    const reader = response.body?.getReader()
    if (!reader) throw new Error('No response body')

    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const data = line.slice(6)
        if (data === '[DONE]') continue
        try {
          const json = JSON.parse(data)
          const delta = json.choices?.[0]?.delta?.content
          if (delta) {
            messages.value[idx].content += delta
            scrollToBottom()
          }
        } catch { /* skip malformed */ }
      }
    }
  } catch (e: any) {
    messages.value[idx].content += `\n[Error: ${e.message}]`
  }
}

function scrollToBottom() {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}
</script>
