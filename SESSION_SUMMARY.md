# Session Summary

## Project
SvelteKit + Cloudflare Workers + D1 + Drizzle ORM + Better Auth

## Dev scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Local dev with emulated D1 (data in `.wrangler/state/`) |
| `bun run dev:remote` | Build + serve via wrangler using real remote D1 |
| `bun run build` | Build app |
| `bun run deploy` | Build + deploy to Cloudflare Workers |
| `bun run check` | Type-check with svelte-check |
| `bun run db:generate` | Generate Drizzle migration from schema changes |
| `wrangler d1 migrations apply DB --remote` | Apply migrations to remote D1 |
| `bun run auth:schema` | Regenerate Better Auth schema tables |
| `wrangler tail` | Stream live logs from deployed worker |
| `wrangler secret put <NAME>` | Set a production secret |

## Key files

- `src/lib/server/db/schema.ts` — DB schema (task table + auth tables)
- `src/lib/server/db/db.ts` — Drizzle D1 client factory
- `src/lib/server/db/index.ts` — Barrel exports (`getDb`, `db`, schema)
- `src/lib/server/auth.ts` — Better Auth setup
- `src/hooks.server.ts` — Auth handle hook (loads D1 binding + session)
- `src/routes/+page.server.ts` — Load function + form action for tasks
- `src/routes/+page.svelte` — Task form + list UI
- `wrangler.jsonc` — Cloudflare Worker config (D1 binding `DB`)
- `svelte.config.js` — SvelteKit config (adapter-cloudflare)
- `drizzle.config.ts` — Drizzle Kit config (remote D1 via API)
- `.env` — Local env vars (D1 token, Better Auth secret, etc.)

## Secrets required for production

```
wrangler secret put BETTER_AUTH_SECRET   # 32-char random string
wrangler secret put ORIGIN               # e.g. https://svelte-cloudflare.esokhalid.workers.dev
```

## Notable fixes

- `adapter-auto` doesn't emulate `platform.env` in dev; switched to `adapter-cloudflare` directly
- `D1Database` type not globally available; switched params to `unknown` + cast
- Missing barrel file `src/lib/server/db/index.ts` (imported by `auth.ts` as `$lib/server/db`)
- `auth.schema.ts` was a placeholder; needed `bun run auth:schema` to generate real tables
- Drizzle migrate fails locally due to token; use `wrangler d1 migrations apply --remote` instead
- CSRF blocks form POST in production-like mode (`wrangler dev --remote` / deployed)
