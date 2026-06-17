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

## Build Plan (8 semanas)

Completado ✅ | En progreso ⏳ | No iniciado ❌

### Fase 0: Fundación (Semana 1) — 75% ✅
| Task | Estado | Description |
|------|--------|-------------|
| 0.1 Benchmark | ✅ | 22 modelos, scoring engine, champion DeepSeek V3 |
| 0.2 Plataforma base | ✅ | Next.js + shadcn + Drizzle + Supabase + layout |
| 0.3 Knowledge Base | ✅ | 1,909 chunks de 11 fuentes (falta pgvector) |
| 0.4 Pipeline RAG | ✅ | POST /api/rag/query con filtro por framework |

### Fase 1: Assessment Engine (Semana 2) — 0% ❌
| Task | Priority | Description |
|------|----------|-------------|
| 1.1 Domain model | 🔴 | 23 dimensiones en 6 bloques (A-F), scoring bimodal |
| 1.2 Orchestrator Agent | 🔴 | Grafo LangGraph: evalúa resultados, decide qué agente activar |
| 1.3 Assessment Agent | 🔴 | Árbol conversacional 23 dimensiones, 3 fases, branching |
| 1.4 Methodology Architect | 🔴 | Toma diagnóstico → genera metodología a medida |
| 1.5 Dashboard resultados | 🔴 | Radar chart, nivel madurez, brechas, PDF exportable |

### Fase 2: Risk + Prioritization (Semana 3) — 0% ❌
| Task | Priority | Description |
|------|----------|-------------|
| 2.1 Integrar LeanPort | 🟡 | Evaluar submódulo vs migración (LeanPort existe con 6 métodos, risk matrix, Elle) |
| 2.2 Risk Management | 🟡 | Matriz 5x5 MIL-STD-882B + ROAM + risk agent |
| 2.3 Prioritization Engine | 🟡 | WSJF, RICE, ICE, MoSCoW, Eisenhower, Kano, etc. |
| 2.4 Fallback templates | 🟢 | Excel templates (baja prioridad) |

### Fase 3: Agent Swarm (Semanas 4-5) — 0% ❌
| Task | Description |
|------|-------------|
| 3.1 Agent Factory | System prompt + RAG retriever + tools |
| 3.2-3.9 | 8 agentes de framework (ver abajo) |
| 3.10 Procesos Agent | Diagramas Mermaid desde descripciones |
| 3.11 Automation Architect | Workflows Make + n8n |

### Fase 4: Integraciones (Semana 6) — 0% ❌
Make, n8n, Notion, ClickUp, Trello (lectura)

### Fase 5: Plataforma (Semanas 7-8) — 0% ❌
Pricing tiers, team management, reportes PDF, onboarding wizard

## Assessment Structure (23 dimensiones, 6 bloques)

| Bloque | Dimensiones | Lo que mide |
|--------|-------------|-------------|
| **A** Estrategia (5) | Liderazgo, Visión, Alineación, OKRs, Cultura | Dirección estratégica |
| **B** Estructura (4) | Gobierno TI, Arquitectura, PMO, Proveedores | Marco organizacional |
| **C** Ejecución (5) | Entrega, Calidad, Riesgos, Capacidad, Métricas | Operación y entrega |
| **D** Innovación (3) | Innovación, Cliente, Aprendizaje | Capacidad de evolucionar |
| **E** Personas (3) | Talento, Equipos, Comunicación | Factor humano |
| **F** Finanzas (3) | Presupuesto, ROI, Costos | Salud financiera |

Cada dimensión usa scoring multi-respondente (CEO, PMO, SM, Dev) con
pesos dinámicos según nivel de madurez y detección de discrepancia >30%.

## Agent System (14 roles)

| # | Agente | Framework | Activa cuando... |
|---|--------|-----------|------------------|
| 0 | **Orchestrator** | Multi | Siempre activo, coordina todos los agentes |
| 1 | **Assessment Agent** | Multi | Fase 1-3: entrevista conversacional |
| 2 | **Portfolio Manager** | SAFe LPM | Score bajo en alineación estratégica |
| 3 | **Program Manager** | SAFe + PMBOK | Dependencias entre equipos/proyectos |
| 4 | **Gobierno Empresarial** | COBIT 2019 | Score bajo en gobierno TI |
| 5 | **Project Manager** | PMBOK 7/8 | Score bajo en entrega/planificación |
| 6 | **RTE** | SAFe RTE 6.0 | Múltiples equipos Scrum sin coordinación |
| 7 | **Scrum Master** | Scrum Guide | Score bajo en agilidad/eventos Scrum |
| 8 | **Arquitecto** | TOGAF 10 | Score bajo en arquitectura empresarial |
| 9 | **Soporte** | ITIL 4 | Score bajo en operaciones/SLA |
| 10 | **Methodology Architect** | Multi | Fase 4: genera metodología personalizada |
| 11 | **Procesos Agent** | BPMN | Necesita diagramas de procesos |
| 12 | **Automation Architect** | Make/n8n | Necesita automatizar flujos |
| 13 | **Risk Agent** | MIL-STD-882B | Score alto en riesgo (Fase 2) |

Máximo 2 agentes simultáneos recomendados. Handoff bidireccional con contexto compartido.

## Scoring Algorithm (Assessment)

```
Score = precision × 0.40 + coherence × 0.35 + latencyScore × 0.12 + throughputScore × 0.08 + costBonus × 0.05

latencyScore  = max(0, 100 - log2(latencyMs/250) × 10)      # logarítmica: 250ms=100, 4s=60
throughputScore = min(100, log2(tok/s/10) × 20)              # logarítmica: 50tok/s=46, 200=86
costBonus     = free ? 5 : low ? 3 : 0
```

## Champion Config

```yaml
primary:
  model: DeepSeek V3
  provider: openrouter
  modelName: deepseek/deepseek-chat
  score: 68/100
fallback:
  model: Llama 3.3 70B
  provider: groq
  modelName: llama-3.3-70b-versatile
by_task:
  chat:     DeepSeek V3
  rag:      DeepSeek V3
  scoring:  DeepSeek V3
  reasoning:Llama 4 Scout (Groq)
  creative: MythoMax L2 13B
```

## User Preferences (Shari)

- Responde en **español**
- Prefiere **conciso y directo** — sin explicaciones de lo obvio
- Segundo cerebro en Obsidian: `C:\Users\shari\OneDrive\Documentos\Diagramas\`
- Stack personal: Ollama (15 modelos), LM Studio, React, TypeScript, Tailwind
- Proyecto activo: Onepage JZB (React 19, CMS landing page)
- Odia: diseños genéricos de IA, layouts centrados de 3 columnas, gradients morados
