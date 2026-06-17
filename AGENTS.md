<!-- BEGIN:nextjs-agent-rules -->
# Next.js 16 Breaking Changes
- `params` is **`Promise<{}>`** — must `await params` in layouts/pages/generateMetadata
- `middleware.ts` renamed to **`proxy.ts`**
- `next lint` deprecated — use `eslint` directly
- `next build` no longer auto-runs linter
- `viewport`/`themeColor`/`colorScheme` removed from metadata — use `generateViewport`
- Read `node_modules/next/dist/docs/` for latest API
<!-- END:nextjs-agent-rules -->

# TransformAI — Full Agent Context

## Quick Identity
- **Usuario:** Shari / Jhordy — México, CTO en formación, Full Stack
- **Proyecto:** TransformAI — plataforma de agentes IA conversacionales para transformación digital
- **Stack:** Next.js 16.2.9 + shadcn/ui + Tailwind v4 + Drizzle + Supabase + Vercel AI SDK v6
- **Repo:** `C:\Users\shari\OneDrive\Escritorio\transformai\`

## Project Vision
Evaluar madurez digital organizacional (23 dimensiones, 6 bloques) mediante entrevista
conversacional con IA → diagnosticar perfil bimodal → recomendar metodología a medida
(PMBOK + SAFe + Scrum + ITIL + COBIT + TOGAF) → desplegar agentes especializados.

No es un tracker, no es e-learning, no es consultoría. Es una plataforma de **conocimiento**.

## What's Real vs Placeholder

| Feature | Status | Notes |
|---------|--------|-------|
| Next.js base + shadcn/ui | ✅ Real | Layout, sidebar, routing |
| Drizzle schema | ✅ Real | 5 tablas: users, orgs, members, assessments, knowledge_chunks |
| Supabase clients | ✅ Real | browser + server, requiere credenciales en .env |
| LLM Provider abstraction | ✅ Real | OpenRouter, Groq, Pollinations, OpenCode |
| RAG pipeline (keyword) | ✅ Real | 1,909 chunks, POST /api/rag/query |
| Knowledge Base UI | ✅ Real | Filtro por framework, consulta en vivo |
| LLM Benchmark | ✅ Real | En `../Design-Sprint-TransformAI/benchmark/` — 22 modelos, scoring engine |
| Assessment engine | ⏳ Placeholder | Solo página vacía — falta el árbol conversacional de 23 dimensiones |
| Dashboard | ⏳ Placeholder | Cards estáticas sin datos reales |
| Settings LLM form | ⏳ Placeholder | Solo lista visual de providers, sin formulario funcional |
| Agent system (14 roles) | ❌ No started | Orchestrator, Assessment, Methodology Architect, etc. |
| LeanPort integration | ❌ No started | Risk matrix, prioritization, Agent Elle — existe en proyecto separado |
| pgvector embeddings | ❌ No started | RAG usa keyword search, falta embedding + vector search |
| Auth multi-tenant | ❌ No started | Supabase Auth configurado pero sin login real |

## Coding Conventions

### General
- **Idioma:** Código en inglés, UI en español, comentarios en español
- **Imports:** `@/` path alias para src/
- **Types:** Strict mode, evitar `any`, exportar interfaces
- **Components:** shadcn/ui style — `cn()` para clases, `forwardRef` cuando aplica
- **Server Components por defecto**, `'use client'` solo cuando hay estado/eventos

### Files & Naming
- `page.tsx` — server component por defecto
- `route.ts` — API routes (POST /api/rag/query)
- `*.tsx` — React components, PascalCase
- `*.ts` — Utilities, camelCase
- `lib/` — Lógica pura (sin JSX)
- `components/` — UI components (con JSX)

### LLM Provider Pattern (src/lib/ai/provider.ts)
```typescript
// Cada provider implementa: (cfg) => LanguageModel
// Usar createOpenAI para OpenAI-compatible, createGroq para Groq
// chat() unifica todos los providers con system + prompt
```

### RAG Pattern (src/lib/rag/index.ts)
```typescript
// Keyword search sobre knowledge-chunks.json
// simpleSearch(query, framework?, topK) → chunks ranked by term frequency
// queryRag() devuelve chunks + context string para LLM
```

## Failure Modes & Gotchas

1. **AI SDK v6 `maxTokens` → `maxOutputTokens`** — el parámetro cambió de nombre
2. **`params` es Promise** — olvidar `await params` causa error en tiempo de compilación
3. **Ollama offline** — si no corre `ollama serve`, falla con "Cannot connect"
4. **Pollinations API lenta** — a veces timeout, es gratis sin API key
5. **NVIDIA API cambió** — modelo `nvidia/llama-3.1-nemotron-70b-instruct` no funciona en /v1/chat/completions (solo `meta/llama-3.3-70b-instruct` funciona)
6. **Keyword RAG limitado** — no entiende sinónimos, solo matching exacto de términos
7. **No hay tests** — el proyecto no tiene suite de tests configurada aún
8. **DeepSeek V3 es champion pero lento** — 14s de latencia promedio vs Groq ~1s

## Commands

```bash
npm run dev        # Dev server :3000
npm run build      # Build producción
npm run lint       # ESLint
npm run db:push    # Push schema a Supabase
npm run db:studio  # Drizzle Studio UI
npx tsx scripts/chunk-knowledge.ts  # Re-extraer chunks de PDFs
```

## Related Projects (Reference Code)

| Project | Path | What to borrow |
|---------|------|----------------|
| **LeanPort** | `C:\Users\shari\OneDrive\Escritorio\Matriz_de_priorizacion\LeanPort\` | RiskMatrix 5x5, Prioritization (WSJF/RICE/MoSCoW), Agent Elle system, next-auth setup, Gantt chart |
| **Arquitecto Prompts** | `C:\Users\shari\OneDrive\Documentos\Diagramas\arquitecto-prompts-web\` | Vercel AI SDK patterns, multi-LLM provider integration, Tron-themed UI |
| **Benchmark** | `C:\Users\shari\OneDrive\Documentos\Diagramas\Design-Sprint-TransformAI\benchmark\` | Scoring engine, 22 model configs, test cases, provider implementations |
| **Architecture Doc** | `C:\Users\shari\OneDrive\Documentos\Diagramas\Design-Sprint-TransformAI\12-platform-architecture-v2.md` | Full spec: 23 dimensions, scoring algorithm, agent definitions, build plan |

## Architecture Decisions (ADRs)

1. **Drizzle + Supabase** sobre Prisma — solicitado por Shari, mejor rendimiento
2. **Keyword RAG first** — pgvector embeddings se agregan después
3. **AI SDK v6 sobre fetch directo** — abstracción de providers, streaming nativo
4. **Solo modelos gratuitos** — sin API keys de pago, todo configurable desde UI
5. **API keys desde frontend** — se persisten en .env del servidor vía server action
6. **Benchmark propio** — no confiar en rankings públicos, medir con casos reales de frameworks
7. **Pollinations sin API key** — URL base: `https://text.pollinations.ai`, modelo: `openai`

## Database Schema (Drizzle)

```typescript
// 5 tablas actuales:
users:            id, email, name, avatarUrl, createdAt, updatedAt
organizations:    id, name, slug, createdAt
organizationMembers: id, orgId, userId, role, joinedAt
assessments:      id, orgId, title, status, responses(JSON), scores(JSON)
knowledgeChunks:  id, framework, title, content, embedding(JSON), metadata(JSON)
```

Próximo: agregar `pgvector` extension para búsqueda semántica en knowledgeChunks.embedding.

## User Preferences (Shari)

- Responde en **español**
- Prefiere **conciso y directo** — sin explicaciones de lo obvio
- Segundo cerebro en Obsidian: `C:\Users\shari\OneDrive\Documentos\Diagramas\`
- Stack personal: Ollama (15 modelos), LM Studio, React, TypeScript, Tailwind
- Proyecto activo: Onepage JZB (React 19, CMS landing page)
- Odia: diseños genéricos de IA, layouts centrados de 3 columnas, gradients morados
