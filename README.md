# TransformAI

Plataforma de agentes IA conversacionales para transformación digital.
Evalúa, diagnostica y guía organizaciones en su madurez digital usando
múltiples frameworks (PMBOK, SAFe, Scrum, ITIL, COBIT, TOGAF).

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | shadcn/ui + Tailwind CSS v4 |
| ORM | Drizzle ORM |
| DB | Supabase (PostgreSQL + pgvector) |
| Auth | Supabase Auth (multi-tenant) |
| LLM | Vercel AI SDK v6 (OpenRouter, Groq, NVIDIA, Pollinations) |

## Estructura

```
src/
├── app/
│   ├── api/rag/query     → Pipeline RAG (búsqueda + generación)
│   ├── assessment/       → Assessment de madurez (23 dimensiones)
│   ├── dashboard/        → Dashboard principal
│   ├── knowledge/        → Knowledge Base con consulta RAG
│   └── settings/         → Configuración de LLM providers
├── components/
│   ├── ui/               → shadcn/ui components
│   └── app-sidebar.tsx   → Sidebar de navegación
└── lib/
    ├── ai/provider.ts    → Abstracción multi-LLM (OpenRouter, Groq, etc.)
    ├── db/schema.ts      → Drizzle schema (users, orgs, assessments)
    ├── rag/index.ts      → Motor de búsqueda en knowledge chunks
    └── supabase/         → Clientes Supabase (browser + server)
```

## Requisitos

- Node.js 20.9+
- Cuenta Supabase (gratuita)
- API keys de LLM providers (OpenRouter, Groq, etc.)

## Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar .env (copiar y llenar)
cp .env.example .env

# 3. Inicializar DB (requiere Supabase corriendo)
npm run db:push

# 4. Iniciar dev server
npm run dev
```

## Benchmark de LLMs

El benchmark evalúa modelos gratuitos de OpenRouter, Groq, NVIDIA y Pollinations
con 6 test cases de frameworks (PMBOK, SAFe, COBIT, TOGAF, ITIL).

```bash
cd benchmark/
npm install
npx tsx src/benchmark.ts
```

**Champion actual:** DeepSeek V3 (OpenRouter) — 68/100

## Knowledge Base

1,909 chunks extraídos de 11 fuentes oficiales:
- PMBOK 6ª, 7ª y 8ª Edición
- SAFe 6.0 (Big Picture, RTE, LPM)
- Scrum Guide 2020
- COBIT 2019
- TOGAF 10 (Official Intro + Pocket Guide)
- ITIL Foundation

```bash
npm run chunks    # Re-extraer chunks de PDFs
```

## Scripts

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Dev server |
| `npm run build` | Build producción |
| `npm run db:push` | Push schema a Supabase |
| `npm run db:generate` | Generar migraciones Drizzle |
| `npm run db:studio` | Drizzle Studio (explorar DB) |
| `npx tsx scripts/chunk-knowledge.ts` | Extraer chunks de PDFs |

## Licencia

MIT
