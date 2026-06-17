import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Configuración de la plataforma</p>
      </div>
      <div className="grid gap-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              LLM Providers
              <Badge variant="secondary">Benchmark v1.0</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Configura tus API keys. Se persisten en el servidor y se rotan desde aquí.
            </p>
            <div className="space-y-3">
              {['OpenRouter', 'Groq', 'NVIDIA', 'Pollinations', 'Ollama', 'LLM7', 'OpenCode'].map((p) => (
                <div key={p} className="flex items-center justify-between rounded-lg border p-3">
                  <span className="text-sm font-medium">{p}</span>
                  <Badge variant="outline">No configurado</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
