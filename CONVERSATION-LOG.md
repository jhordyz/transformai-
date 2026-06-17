# Conversation Log — Sesión 17 Jun 2026

> Registro de la conversación entre Shari (Jhordy) y el LLM (opencode-go).
> Esta es una transcripción editada para claridad.

---

## Contexto Inicial

Proyecto TransformAI en `C:\Users\shari\OneDrive\Escritorio\transformai\`.
Documento de arquitectura en `C:\Users\shari\OneDrive\Documentos\Diagramas\Design-Sprint-TransformAI\12-platform-architecture-v2.md`.
Benchmark en `C:\Users\shari\OneDrive\Documentos\Diagramas\Design-Sprint-TransformAI\benchmark\`.

Stack: Next.js 16.2.9 + Tailwind v4 + shadcn/ui + Drizzle + Supabase + Vercel AI SDK v6.

---

## Resumen de Acciones

### Benchmark LLM
- **Problema**: AI SDK v4 incompatible con `@ai-sdk/openai` v2 (spec v2 vs v1)
- **Solución**: Upgrade a `ai` v6.0.207 + `@ai-sdk/openai` v3.0.72
- **Scoring refinado**: pesos calidad 75% (precision 0.40 + coherence 0.35), latencia logarítmica
- **Champion**: DeepSeek V3 (68/100) — OpenRouter, free
- **Nuevos modelos**: qwen-plus, qwen3-coder, pollinations, opencode-zen/go
- **22 modelos** en registry, 0 paid

### Debug de Providers
- **Polinisation**: URL corregida de `api.polinisation.com` → `https://text.pollinations.ai`, sin API key
- **NVIDIA**: Nueva API key funcional, solo `meta/llama-3.3-70b-instruct` funciona
- **Ollama**: Offline (correr `ollama serve`)
- **OpenCode Zen/Go**: Configurable vía `.env`

### Setup Plataforma (Fase A)
- `npx create-next-app@latest transformai` con TypeScript + Tailwind + ESLint
- shadcn/ui init + componentes (sidebar, card, badge, button, sheet, etc.)
- Drizzle schema: `users`, `organizations`, `organization_members`, `assessments`, `knowledge_chunks`
- Supabase clients: `client.ts` (browser), `server.ts` (server)
- Rutas: `/dashboard`, `/assessment`, `/knowledge`, `/settings`
- Sidebar de navegación con iconos (lucide-react)

### Knowledge Base (Fase B)
- Script `scripts/chunk-knowledge.ts` para chunkear PDFs
- **1,909 chunks** de 11 fuentes: PMBOK 6/7/8, SAFe 6.0 (Big Picture, RTE, LPM), Scrum Guide, COBIT 2019, TOGAF 10 (Official + Pocket), Principios SAFe
- Output en `data/chunks/knowledge-chunks.json`

### LeanPort Bridge (Fase C)
- `src/lib/ai/provider.ts` — Abstracción sobre 4 providers: OpenRouter, Groq, Pollinations, OpenCode
- Basado en arquitectura de LeanPort (ProviderRouter + AgentCore)
- Usa Vercel AI SDK v6 (`generateText`)

### Pipeline RAG (Fase D)
- `POST /api/rag/query` — endpoint con búsqueda keyword + generación LLM
- Filtro por framework: pmbok, safe, scrum, itil, cobit, togaf
- Client-side UI en `/knowledge` con selector de framework y consulta en vivo
- Fuentes citadas en cada respuesta

### Documentación
- `README.md` completo
- `AGENTS.md` con: stack, rutas, proveedores, benchmark, RAG, build plan, 14 agentes, scoring algorithm, champion config, ADRs, user preferences
- `CONVERSATION-LOG.md` (este archivo)
- `CLAUDE.md` referenciando AGENTS.md

### Git
- `git init` + 3 commits en `main`
- Push a `https://github.com/jhordyz/transformai-`

---

## Decisiones Clave

1. **Drizzle + Supabase** sobre Prisma — solicitado por Shari
2. **Keyword RAG first** — pgvector después
3. **Sin modelos de pago** — solo free tier
4. **API keys desde frontend** — persistir en .env via server action
5. **Pollinations sin API key** — `https://text.pollinations.ai`, modelo `openai`
6. **Benchmark propio** — no confiar en rankings públicos

---

## Pendientes

- Configurar Supabase (URL + anon key en `.env`)
- `npm run db:push` para crear tablas
- Agregar pgvector para búsqueda semántica
- Assessment Engine (árbol conversacional 23 dimensiones)
- Orchestrator Agent (LangGraph)
- Methodology Architect
- Integrar LeanPort (RiskMatrix, Prioritization, Agent Elle)
- Login real con Supabase Auth
- Dashboard con datos reales
- Settings con formulario de API keys funcional
