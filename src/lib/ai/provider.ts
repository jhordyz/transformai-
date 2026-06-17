import { createOpenAI } from '@ai-sdk/openai'
import { createGroq } from '@ai-sdk/groq'
import { generateText, type LanguageModel } from 'ai'

export type LLMProvider = 'openrouter' | 'groq' | 'pollinations' | 'opencode'

interface ProviderConfig {
  apiKey?: string
  baseURL?: string
  modelName: string
}

const PROVIDER_MAP: Record<LLMProvider, (cfg: ProviderConfig) => LanguageModel> = {
  openrouter: (cfg) => createOpenAI({
    apiKey: cfg.apiKey,
    baseURL: cfg.baseURL || 'https://openrouter.ai/api/v1',
    headers: { 'HTTP-Referer': 'https://transformai.app', 'X-Title': 'TransformAI' },
  })(cfg.modelName),

  groq: (cfg) => createGroq({ apiKey: cfg.apiKey })(cfg.modelName),

  pollinations: (cfg) => createOpenAI({
    baseURL: cfg.baseURL || 'https://text.pollinations.ai',
    apiKey: 'no-key-needed',
  })(cfg.modelName),

  opencode: (cfg) => createOpenAI({
    apiKey: cfg.apiKey,
    baseURL: cfg.baseURL || 'https://openrouter.ai/api/v1',
  })(cfg.modelName),
}

export async function chat(params: {
  provider: LLMProvider
  modelName?: string
  system: string
  prompt: string
  maxTokens?: number
}) {
  const provider = params.provider
  const config: Record<LLMProvider, ProviderConfig> = {
    openrouter: {
      apiKey: process.env.OPENROUTER_API_KEY,
      modelName: params.modelName || 'deepseek/deepseek-chat',
    },
    groq: {
      apiKey: process.env.GROQ_API_KEY,
      modelName: params.modelName || 'llama-3.1-8b-instant',
    },
    pollinations: {
      modelName: params.modelName || 'openai',
    },
    opencode: {
      apiKey: process.env.OPENCODE_API_KEY || process.env.OPENROUTER_API_KEY,
      modelName: params.modelName || 'deepseek-v4-flash',
    },
  }

  const cfg = config[provider]
  if (!cfg.apiKey && provider !== 'pollinations') {
    throw new Error(`API key not configured for ${provider}`)
  }

  const model = PROVIDER_MAP[provider](cfg)
  const result = await generateText({
    model,
    system: params.system,
    prompt: params.prompt,
    maxOutputTokens: params.maxTokens ?? 2048,
  })

  return { text: result.text, usage: result.usage }
}
