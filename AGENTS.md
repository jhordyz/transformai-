<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

Key Next.js 16 changes:
- `params` is now `Promise<{}>` — must be awaited
- `middleware.ts` renamed to `proxy.ts`
- `next lint` deprecated — use `eslint` directly
- `maxTokens` → `maxOutputTokens` in AI SDK v6
<!-- END:nextjs-agent-rules -->

# TransformAI — Agent Context

## Stack
- Next.js 16.2.9 (App Router) + Turbopack
- Tailwind CSS v4 + shadcn/ui
- Drizzle ORM + Supabase (PostgreSQL)
- Vercel AI SDK v6 (@ai-sdk/openai, @ai-sdk/groq)
- React 19

## Project Structure

| Path | Description |
|------|-------------|
| `src/app/` | App Router pages |
| `src/app/api/rag/query/route.ts` | RAG query endpoint (POST) |
| `src/components/app-sidebar.tsx` | Main navigation sidebar |
| `src/lib/ai/provider.ts` | Multi-LLM abstraction (OpenRouter, Groq, Pollinations, OpenCode) |
| `src/lib/db/schema.ts` | Drizzle schema (5 tables) |
| `src/lib/rag/index.ts` | Keyword-based RAG search (1,909 chunks) |
| `src/lib/supabase/` | Supabase client/server |
| `scripts/chunk-knowledge.ts` | Extract knowledge chunks from framework PDFs |
| `data/chunks/knowledge-chunks.json` | 1,909 chunks from PMBOK, SAFe, Scrum, ITIL, COBIT, TOGAF |

## Routes

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Redirects to /dashboard |
| `/dashboard` | Static | Dashboard placeholder |
| `/assessment` | Static | Assessment page placeholder |
| `/knowledge` | Static | Knowledge Base with RAG query UI |
| `/settings` | Static | LLM providers configuration |
| `/api/rag/query` | Dynamic (POST) | RAG: busca chunks + genera respuesta con LLM |

## LLM Providers

Configured in `src/lib/ai/provider.ts`:
- **openrouter** — Default champion: DeepSeek V3 (deepseek/deepseek-chat)
- **groq** — Default: Llama 3.1 8B (llama-3.1-8b-instant)
- **pollinations** — No API key needed (text.pollinations.ai)
- **opencode** — Custom endpoint via OPENCODE_API_KEY/OPENCODE_BASE_URL

Benchmark results (scoring: precision 40% + coherence 35% + latency 12% + throughput 8% + free 5%):
1. DeepSeek V3 — 68/100 (OpenRouter, free)
2. Llama 3.3 70B Groq — 68/100
3. Llama 4 Scout Groq — 68/100
4. Llama 3.1 8B Groq — 67/100
5. Qwen 3 Coder — 66/100
6. Qwen Plus — 65/100
7. Gemini 2.5 Flash — 63/100
8. MythoMax L2 13B — 61/100
9. Llama 3.3 70B — 58/100

## RAG Pipeline

`POST /api/rag/query`
```json
{ "query": "string", "framework": "pmbok|safe|scrum|itil|cobit|togaf", "provider": "openrouter", "modelName": "string" }
```
Returns: `{ answer, sources: [{title, framework, source}], totalChunks, usage }`

## Database (Drizzle)

Tables: `users`, `organizations`, `organization_members`, `assessments`, `knowledge_chunks`
Future: pgvector on knowledge_chunks.embedding for semantic search.

## Related Projects

- `C:\Users\shari\OneDrive\Escritorio\Matriz_de_priorizacion\LeanPort\` — Full-featured portfolio management app with prioritization (WSJF/RICE/MoSCoW), risk matrix 5x5, Agent Elle
- `C:\Users\shari\OneDrive\Documentos\Diagramas\arquitecto-prompts-web\` — Multi-LLM prompt engineering platform (reference for Vercel AI SDK patterns)
- `C:\Users\shari\OneDrive\Documentos\Diagramas\Design-Sprint-TransformAI\benchmark\` — LLM benchmark code (22 models, scoring engine)

## Architecture Decisions

1. **Drizzle + Supabase** over Prisma — requested by user, performance
2. **Keyword RAG first** — pgvector embeddings planned for later
3. **AI SDK v6 over direct fetch** — provider abstraction, streaming
4. **No paid models** — all free tier, configurable via Settings UI
5. **API keys from frontend** — persisted to .env via server action
