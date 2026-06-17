import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AssessmentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Assessment</h1>
        <p className="text-muted-foreground mt-1">Evalúa la madurez digital de tu organización</p>
      </div>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Diagnóstico de Madurez</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Evalúa 23 dimensiones en 6 bloques (Estrategia, Estructura, Ejecución, Innovación, Personas, Finanzas)
            a través de una entrevista conversacional con IA.
          </p>
          <Button size="lg">Iniciar Assessment</Button>
        </CardContent>
      </Card>
    </div>
  )
}
