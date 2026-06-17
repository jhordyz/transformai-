'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const FRAMEWORKS = [
  { id: 'pmbok', label: 'PMBOK' },
  { id: 'safe', label: 'SAFe' },
  { id: 'scrum', label: 'Scrum' },
  { id: 'itil', label: 'ITIL' },
  { id: 'cobit', label: 'COBIT' },
  { id: 'togaf', label: 'TOGAF' },
]

export default function KnowledgePage() {
  const [query, setQuery] = useState('')
  const [framework, setFramework] = useState('')
  const [answer, setAnswer] = useState('')
  const [sources, setSources] = useState<{ title: string; framework: string }[]>([])
  const [loading, setLoading] = useState(false)

  async function handleSearch() {
    if (!query.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/rag/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, framework: framework || undefined }),
      })
      const data = await res.json()
      setAnswer(data.answer || data.error)
      setSources(data.sources || [])
    } catch {
      setAnswer('Error al consultar')
    }
    setLoading(false)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
        <p className="text-muted-foreground mt-1">1,909 chunks de PMBOK, SAFe, Scrum, ITIL, COBIT y TOGAF</p>
      </div>

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Consulta RAG</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFramework('')}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${!framework ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
            >
              Todos
            </button>
            {FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                onClick={() => setFramework(framework === fw.id ? '' : fw.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${framework === fw.id ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
              >
                {fw.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Ej: Cuales son los 12 principios de PMBOK?"
              className="flex-1 rounded-lg border px-4 py-2 text-sm"
            />
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? 'Consultando...' : 'Consultar'}
            </Button>
          </div>

          {answer && (
            <div className="rounded-lg border p-4 text-sm whitespace-pre-wrap">{answer}</div>
          )}

          {sources.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">Fuentes:</p>
              {sources.map((s, i) => (
                <Badge key={i} variant="outline" className="mr-1">
                  {s.framework}: {s.title}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

