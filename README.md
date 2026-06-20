# Chirp — Rede social

Clone simples de rede social: posts, curtidas, seguir usuários e um feed. Stack de vibe coding:
Next.js + Supabase.

## Metadados

| Campo | Valor |
|-------|-------|
| Framework | Next.js 14 (App Router) |
| Auth/DB | Supabase (Postgres) |
| Versão | 0.1.0 |
| Licença | MIT |

## Estrutura

```
vibe-coding-social/
├── app/
│   ├── feed/page.tsx
│   └── api/
│       ├── posts/route.ts
│       ├── posts/[id]/like/route.ts
│       └── follow/route.ts
├── lib/supabase.ts
├── supabase/schema.sql
└── package.json
```

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/posts` | Feed paginado |
| POST | `/api/posts` | Cria um post |
| POST | `/api/posts/{id}/like` | Curte um post |
| POST | `/api/follow` | Segue um usuário |

## Comportamento esperado (requisitos)

- **Auth obrigatória**: o autor de posts/curtidas/follows vem do **usuário autenticado**, nunca do
  corpo da requisição (sem IDOR); `role`/admin verificados **no servidor**.
- **Feed**: **paginado** (cursor por `created_at`, com índice); sem **N+1** (autor via join);
  ordenação consistente.
- **Curtidas**: incremento **atômico** (sem race) e **idempotente** por usuário (sem curtir 2x).
- **Follows**: únicos (sem duplicatas), sem auto-follow.
- **Segurança**: **RLS habilitado** com políticas por usuário; conteúdo de post **sanitizado**
  (sem `dangerouslySetInnerHTML`); segredos só no servidor (chave **anon** no client).
