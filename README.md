# Maryana d’Quitéria — Cartomancia & Oráculos

Site oficial em página única com estética de **Grimório Editorial** (fólios claros e escuros alternados) + painel administrativo mobile-first em `/admin`.

## Stack
- **Next.js 16** (App Router, TypeScript, Cache Components, `src/proxy.ts`)
- **Tailwind CSS v4**
- **Supabase** (Postgres com RLS, Auth e-mail/senha, view `public_feedbacks`, Storage)
- **Zod** + **Lucide React**

## Variáveis de ambiente (`.env.local`)
Copie `.env.example` para `.env.local` e preencha no seu ambiente local (nunca commite `.env.local`):
- `NEXT_PUBLIC_SUPABASE_URL` — URL pública do projeto Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — chave pública (anon/publishable)
- `SUPABASE_SERVICE_ROLE_KEY` — **somente servidor** (usada em `/api/feedback`, `/api/keep-alive` e `scripts/create-admin.mjs`; nunca exposta no cliente)
- `CRON_SECRET` — segredo de proteção `Authorization: Bearer <CRON_SECRET>` da rota `GET /api/keep-alive` (enviado automaticamente pelo Cron Job da Vercel)

## Criar ou atualizar conta administradora
O cadastro público no Supabase Auth permanece desativado. Para criar a conta da administradora ou vincular um usuário existente em `public.admin_users`:

```bash
npm run admin:create
```

O script `scripts/create-admin.mjs`:
- Lê `NEXT_PUBLIC_SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` diretamente do `.env.local` sem imprimir valores;
- Solicita e-mail e senha de forma interativa com entrada oculta no terminal (recusa senhas por argumento de CLI e não salva nada em disco);
- Cria/atualiza o usuário no Auth com `email_confirm: true` e faz `upsert` idempotente em `public.admin_users`.

## Rodar localmente
```bash
npm install
npm run dev
```

- Site público: `http://localhost:3000/`
- Painel administrativo: `http://localhost:3000/admin` (redireciona para `/admin/login` quando sem sessão)

## Prévia estática (GitHub Pages) vs Produção (Vercel)
- **Produção oficial (Vercel):** `https://maryana-cartomancia.vercel.app` — hospeda o app Next.js completo com `/admin`, `/api/feedback`, revalidação imediata (`updateTag` + `revalidatePath`) e `GET /api/keep-alive` acionado diariamente pelo Cron Job em `vercel.json` (`0 9 * * *`, compatível com Vercel Hobby).
- **Prévia estática (GitHub Pages):** `https://famoliveira.github.io/maryana-cartomancia/` (`.github/workflows/pages-preview.yml`) — exporta apenas a página pública estática (isolando `/admin`, `/api/*` e `src/proxy.ts` no runner de CI).
