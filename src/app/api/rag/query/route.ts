import { NextRequest, NextResponse } from 'next/server'
import { queryRag } from '@/lib/rag'
import { chat } from '@/lib/ai/provider'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, framework, provider = 'openrouter', modelName } = body

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'query is required' }, { status: 400 })
    }

    const ragResult = await queryRag({ query, framework })

    const systemPrompt = `Eres un consultor experto en transformacion digital.
Usa SOLO el siguiente contexto para responder. Si no hay suficiente informacion, di que no lo sabes.

CONTEXTO:
${ragResult.context || '(sin contexto disponible)'}

Responde en español, concreto y accionable.`

    const result = await chat({
      provider,
      modelName,
      system: systemPrompt,
      prompt: query,
    })

    return NextResponse.json({
      answer: result.text,
      sources: ragResult.chunks.map(c => ({
        title: c.title,
        framework: c.framework,
        source: c.source,
      })),
      totalChunks: ragResult.totalChunks,
      usage: result.usage,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
