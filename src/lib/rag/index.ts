import * as fs from 'fs'
import * as path from 'path'

interface Chunk {
  framework: string
  title: string
  content: string
  source: string
}

let chunksCache: Chunk[] | null = null

function loadChunks(): Chunk[] {
  if (chunksCache) return chunksCache
  const filePath = path.join(process.cwd(), 'data', 'chunks', 'knowledge-chunks.json')
  if (!fs.existsSync(filePath)) return []
  chunksCache = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  return chunksCache!
}

function simpleSearch(query: string, framework?: string, topK = 8): Chunk[] {
  const chunks = loadChunks()
  const queryLower = query.toLowerCase()
  const queryTerms = queryLower.split(/\s+/).filter(t => t.length > 3)

  let filtered = framework
    ? chunks.filter(c => c.framework === framework)
    : chunks

  const scored = filtered.map(chunk => {
    const contentLower = chunk.content.toLowerCase()
    let score = 0

    for (const term of queryTerms) {
      const regex = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
      const matches = chunk.content.match(regex)
      if (matches) score += matches.length * 2
    }

    const titleLower = chunk.title.toLowerCase()
    for (const term of queryTerms) {
      if (titleLower.includes(term)) score += 5
    }

    if (chunk.framework) {
      const fwLower = chunk.framework.toLowerCase()
      if (queryLower.includes(fwLower)) score += 10
    }

    return { chunk, score }
  })

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter(s => s.score > 0)
    .map(s => s.chunk)
}

export async function queryRag(params: {
  query: string
  framework?: string
  topK?: number
}): Promise<{ chunks: Chunk[]; context: string; totalChunks: number }> {
  const chunks = simpleSearch(params.query, params.framework, params.topK)

  const context = chunks
    .map(c => `[${c.framework.toUpperCase()}] ${c.title}\n${c.content.slice(0, 1000)}`)
    .join('\n\n---\n\n')

  return {
    chunks,
    context,
    totalChunks: loadChunks().length,
  }
}
