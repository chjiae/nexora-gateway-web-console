<template>
  <div>
    <h2 class="text-xl font-semibold mb-6">Overview</h2>

    <n-grid :cols="4" :x-gap="16" :y-gap="16" responsive="screen">
      <n-grid-item>
        <n-card>
          <n-statistic label="Active API Keys" :value="0" />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card>
          <n-statistic label="Providers" :value="0" />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card>
          <n-statistic label="Endpoints" :value="0" />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card>
          <n-statistic label="Model Routes" :value="0" />
        </n-card>
      </n-grid-item>
    </n-grid>

    <n-card class="mt-6" title="Quick Start">
      <n-steps :current="0" vertical>
        <n-step title="Create a Provider" description="Register an upstream AI provider (e.g., OpenAI, Anthropic, DeepSeek)" />
        <n-step title="Add an Endpoint" description="Configure the provider endpoint URL, protocol support, and API key" />
        <n-step title="Create a Model Route" description="Map model aliases to upstream models and protocols" />
        <n-step title="Generate an API Key" description="Create API keys to access models through the gateway" />
        <n-step title="Start Using" description="Use Chat, Playground, or integrate via OpenAI/Anthropic compatible API" />
      </n-steps>
    </n-card>
  </div>
</template>
