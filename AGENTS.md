# AGENTS.md - Maryana d'Quitéria (Cartomancia & Oráculos)

## Contexto do projeto
Site público em página única (catálogo de cartomancia, informações, FAQ, feedbacks anônimos e agendamento via WhatsApp) + painel administrativo em `/admin` para a própria Maryana gerenciar textos, preços, serviços, categorias seladas e moderação de feedbacks.

## Contatos oficiais (prioridade absoluta)
Ignorar completamente o `@maryz.cartomancia` da referência antiga. Os contatos oficiais são:
- Marca: Maryana d'Quitéria / Cartomancia & Oráculos
- WhatsApp (exibição): +55 53 8121-0783
- WhatsApp (link wa.me): 5553981210783
- Instagram profissional: https://www.instagram.com/maryanacartomancia/ (@maryanacartomancia)
- Instagram pessoal: https://www.instagram.com/maryanacenteno/ (@maryanacenteno)
Todos esses campos permanecem editáveis via `/admin` (`site_settings`).

## Identidade visual — Grimório Editorial (fólios claros e escuros alternados)
Estética de livro antigo ilustrado e contemporâneo (grimório editorial), **proibindo** estética de template dark SaaS, visual genérico de IA, glassmorphism, glows neon e gradientes chamativos:
- **Ritmo de fólios (apenas 3 trocas de fólio com filete de encadernação):**
  - Header escuro constante (`rgba(8, 8, 10, 0.94)` com borda dupla prata).
  - **Fólio Claro 1:** Hero + divisor adaga + Sobre (Capítulo I) + fecho Lua Tripla em gravura escura.
  - **Fólio Escuro 1:** Consultas e Valores (II), Jogo Anual 2027 (III), Métodos Temáticos (IV) e Páginas Seladas (V).
  - **Fólio Claro 2:** Perguntas Frequentes (VI) + epígrafe "Um último lembrete".
  - **Fólio Escuro 2:** Feedbacks (VII), Contato (VIII) e Rodapé.
- **Paleta Fólio Claro (pergaminho editorial):**
  - Fundo principal: `#f3efe7` com textura sutil de papel (3–4%, `pointer-events-none`)
  - Superfície secundária: `#eae4d8`
  - Títulos: `#16141a`
  - Texto corrido: `#26232b`
  - Texto secundário/metadados: `#595261`
  - Ornamentos/filetes: `#2a2630` e `#857f8c`
  - Ametista editorial: `#664a91` e `#8568b0`
- **Paleta Fólio Escuro (linho noturno):**
  - Fundo principal: `#08080a` com textura sutil de linho (4–6%, `pointer-events-none`)
  - Superfícies secundárias: `#111016` e `#17151f`
  - Títulos: `#f1eef6`
  - Texto corrido: `#d7d3de`
  - Texto secundário/metadados: `#a7a1b3`
  - Prata: `#e4e1ea` / `#c6c1ce` | Filetes: `rgba(215, 211, 222, 0.24)` (sutil) e `rgba(215, 211, 222, 0.50)` (destaque)
  - Ametista noturna: `#b39de6`, `#8a6ec4` e superfície selada `#211833`
- **Ametista na medida (10–15%):** restrita à assinatura manuscrita, capitulares, selos de cera/badges das páginas seladas, estado ativo do menu e do índice de consultas, foco/hover e detalhes discretos de ícones. Nunca inundar fundos, retratos ou textos base com roxo.
- **Geometria:** cantos discretos de `6px` a `8px` (`6px` em botões/abas/inputs, `8px` em pranchas/cartões/modais), combinados com molduras duplas, filigranas barrocas e filetes duplos (`border-double`).
- **Tipografia (via `next/font/google`):**
  - Logo nome: `IM Fell English SC`
  - Logo subtítulo e preços: `Cormorant Garamond` (preços com peso `600`, `lining-nums tabular-nums`)
  - Títulos de seção e pranchas: `Bodoni Moda` (caixa alta com tracking elegante)
  - Rótulos, menu, capítulos em numerais romanos e botões: `Cinzel`
  - Texto corrido / livro: `EB Garamond` (`17.5px+` e `line-height` ~`1.72` no mobile; `18.5px–19px` no desktop). **Texto editorial (desktop e mobile):** justificado com `lang="pt-BR"`, `text-align: justify`, `text-justify: inter-word`, `hyphens: auto`, `-webkit-hyphens: auto`, `hyphenate-limit-chars: 6 3 2`, `word-spacing: normal` e `text-wrap: pretty` (Hero, Sobre, Jogo Anual, Modal "Saiba mais", respostas do FAQ e epígrafe "Um último lembrete"). Recuo de `1.6em` a partir do 2º parágrafo nos blocos narrativos do `#sobre`. Cartões curtos, listas com marcadores, rótulos e formulários permanecem alinhados à esquerda.
  - Assinatura manuscrita sob o retrato e capitular `S` do Hero: `Splash`
- **Elementos icônicos:**
  - Monograma MQ em SVG prata/ametista.
  - Retrato oval em P&B fotográfico puro no Fólio Claro 1 (coluna direita no desktop, destaque calibrado no topo no mobile) com moldura barroca preta pesada em SVG, assinatura `Splash` `#664a91` e `@maryanacartomancia`.
  - Divisor de adaga em SVG grafite entre Hero e Sobre; capitulares em caixa xilográfica no Sobre; Lua Tripla em gravura escura no fecho do Fólio Claro 1; pranchas filigranadas prata nas Consultas; xilogravura noturna (montanhas, pinheiros, lua e estrelas) no Jogo Anual; pentagramas invertidos nos Feedbacks.

## Categorias seladas ("Páginas Seladas")
4 categorias cadastradas com `status = 'coming_soon'`, exibidas na seção **Páginas Seladas** (badge **Capítulo selado**, rodapé **Abertura futura**, sem usar a expressão "em breve") e destraváveis pelo `/admin` (`status = 'active'`):
1. `perfumes` — Perfumes (`sort_order: 4`)
2. `banhos` — Banhos (`sort_order: 5`)
3. `trabalhos-espirituais` — Trabalhos Espirituais (`sort_order: 6`)
4. `cursos` — Cursos (`sort_order: 7`)

## Mobile First & Compatibilidade WebView (obrigatório)
- O celular (320px, 360px, 375px a 430px, incluindo WebView do WhatsApp) é a tela principal, tanto no site público quanto no `/admin`.
- Zero overflow horizontal (`scrollWidth <= innerWidth`), nunca usar `overflow-x: hidden` em `html`/`body` (usar `overflow-x: clip` apenas em wrappers internos), `min-w-0` em filhos de grid/flex, sem larguras fixas > 100%, sem `mask-image` complexo, sem altura fixa em cartões com texto, `pointer-events-none` em todo ornamento, `touch-action: manipulation` e alvos mínimos de `48px` em hambúrguer e botões.
- `Reveal` com `threshold: 0.01`, `rootMargin: '0px 0px -24px 0px'` (via `IntersectionObserver` + fallback passivo de scroll/resize e respeito a `prefers-reduced-motion`, sem timeout global); Hero nasce imediatamente visível.
- O desktop (1280px+) deve ser uma expansão editorial própria (2 colunas assimétricas no Hero com texto+CTAs à esquerda e retrato oval à direita, 2 colunas equilibradas com filete vertical no Sobre, 2 colunas com xilogravura lateral emoldurada no Jogo Anual, 2x2 nas Páginas Seladas e Feedbacks em largura editorial sem vazios laterais).

## Problemas da referência antiga (PROIBIDO repetir)
1. Modal "Saiba mais" estreito e difícil de ler dentro do card (usar modal/sheet amplo, confortável e com boa rolagem interna).
2. Botão flutuante de WhatsApp cobrindo texto, botões `Agendar`, formulários, drawer, modal ou rodapé no celular.
3. Menu mobile cortado ou em rolagem horizontal sem indicação (usar drawer limpo, acessível e em Portal).
4. Texto justificado sem controle gerando rios de espaço ou hifenização quebrada (usar `lang="pt-BR"`, `hyphens: auto`, `hyphenate-limit-chars: 6 3 2` e medida calibrada no mobile e desktop).
5. Contraste baixo em textos pequenos.
6. Fonte/estilização dos preços confusa ou difícil de ler.

## Arquitetura, dados e segurança
- Stack: Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Supabase (Postgres, Auth, Storage), Zod, Lucide React, Vercel (Hobby).
- Cache: página pública via Server Components cacheados; toda Server Action de escrita no `/admin` chama `revalidatePath('/')`.
- Feedbacks anônimos e moderados pelo `/admin`:
  - Envio direto ao banco via Route Handler (`/api/feedback`) com validação Zod, honeypot anti-bot e status inicial obrigatório `'pending'`.
  - Nunca liberar `SELECT` público direto na tabela `feedbacks` nem expor `author_name_private` fora do `/admin`. A página pública lê apenas da view `public_feedbacks` (`status = 'approved'`, sem o campo de nome privado).
- Auth `/admin`: Supabase Auth com e-mail/senha, cadastro público desativado, autorização validada por `admin_users` + função SQL `public.is_admin()` em todas as políticas RLS.
- Anti-pausa Supabase Free: rota `GET /api/keep-alive` (dinâmica via `connection()` com `Cache-Control: no-store`), protegida por `Authorization: Bearer <CRON_SECRET>` com comparação em tempo constante, fazendo upsert na tabela `keep_alive` (`id = 1`) via Cron Job diário da Vercel (`vercel.json`, `"0 9 * * *"`).

## Painel Administrativo (`/admin` — Fase 3)
- **Segurança em camadas:** `src/proxy.ts` (`matcher: ["/admin/:path*"]`) atualiza sessão SSR e bloqueia acesso sem sessão ou fora de `public.admin_users`; cada Server Component chama `requireAdmin()` e toda Server Action chama `requireAdminAction()` antes de gravar usando o client autenticado sob RLS (`public.is_admin()`). `SUPABASE_SERVICE_ROLE_KEY` é estritamente server-side (nunca em `NEXT_PUBLIC_*` nem no bundle cliente).
- **Rotas construídas:**
  - `/admin/login` — login estilo grimório (sem cadastro; não-admin recebe tela de acesso negado com botão sair).
  - `/admin` — visão geral com contadores ao vivo e atalhos.
  - `/admin/consultas` — CRUD completo, preços em `R$` (`price_cents`), textos do "Saiba mais", reordenação e visibilidade de Consultas e Jogo Anual 2027.
  - `/admin/metodos` — CRUD completo de Métodos Temáticos e posições (`✦`).
  - `/admin/seladas` — gestão das 4 Páginas Seladas (`perfumes`, `banhos`, `trabalhos-espirituais`, `cursos`) com alternância entre `coming_soon` (selada), `active` (aberta) e `hidden` (oculta).
  - `/admin/textos` — edição agrupada de `site_settings` (contatos, boas-vindas, blocos estruturados do Sobre e chamadas das seções), com campos protegidos somente leitura.
  - `/admin/feedbacks` — moderação por abas (`pendentes`, `aprovados`, `rejeitados`), visualização do nome privado interno, aprovação/rejeição/exclusão com confirmação e reflexo imediato na home pública.
  - `/admin/conta` — e-mail autenticado, troca de senha e logout.
- **Cadastro de admin local:** `npm run admin:create` (`scripts/create-admin.mjs`) lê `.env.local` sem imprimir valores, pede e-mail e senha oculta no terminal e faz upsert idempotente em `public.admin_users`.
- **Teste local:** rode `npm run dev`, crie a conta com `npm run admin:create` e acesse `http://localhost:3000/admin`.
- **Export estático (GitHub Pages):** `.github/workflows/pages-preview.yml` isola `/admin`, `/api` e `src/proxy.ts` no ambiente de CI para manter a prévia estática funcionando sem vazar código administrativo (`https://famoliveira.github.io/maryana-cartomancia/`).
- **Fase 4 (concluída — Produção na Vercel):**
  - Projeto `maryana-cartomancia` publicado na Vercel (Hobby) vinculado ao repositório `Famoliveira/maryana-cartomancia` (branch `master`): `https://maryana-cartomancia.vercel.app`.
  - Variáveis configuradas em Production e Preview na Vercel (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET` — segredos estritamente server-side).
  - Rota `GET /api/keep-alive` + cron diário `0 9 * * *` em `vercel.json` validados em produção (`401` sem/com auth inválida, `200` com `CRON_SECRET` atualizando `keep_alive.last_ping_at`).
  - Próximo passo operacional: criar a conta real da Maryana via `npm run admin:create` (com e-mail e senha definidos por ela).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
