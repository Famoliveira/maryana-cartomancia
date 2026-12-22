# AGENTS.md - Maryana d'Quitéria (Cartomancia & Oráculos)

## Contexto do projeto
Site público em página única (catálogo de cartomancia, informações, FAQ, feedbacks anônimos e agendamento via WhatsApp) + painel administrativo em `/admin` para a própria Maryana gerenciar textos, preços, serviços, categorias "em breve" e moderação de feedbacks.

## Contatos oficiais (prioridade absoluta)
Ignorar completamente o `@maryz.cartomancia` da referência antiga. Os contatos oficiais são:
- Marca: Maryana d'Quitéria / Cartomancia & Oráculos
- WhatsApp (exibição): +55 53 8121-0783
- WhatsApp (link wa.me): 5553981210783
- Instagram profissional: https://www.instagram.com/maryanacartomancia/ (@maryanacartomancia)
- Instagram pessoal: https://www.instagram.com/maryanacenteno/ (@maryanacenteno)
Todos esses campos permanecem editáveis via `/admin` (`site_settings`).

## Identidade visual base (referência para elevar, não copiar cegamente)
Manter o DNA de grimório gótico/barroco preto, branco e prata com destaque roxo/lilás pontual, mas elevar o acabamento, a composição, o espaçamento, o contraste e as micro-interações para um nível moderno e sofisticado:
- Paleta base:
  - Fundo principal: `#050505` (e superfície secundária `#080808`, podendo usar profundidade/camadas sutis e textura fina de papel escuro)
  - Títulos: `#ededed`
  - Texto principal: `#cbcbcb`
  - Texto secundário: `#a6a6a6` (garantir contraste AA real em textos pequenos)
  - Prata/ornamentos: `#c9c9c9` e brilho prata `#e8e8e8`
  - Destaque roxo/lilás pontual (pedido pela Maryana e presente na assinatura da referência): base `#b39de6` e variações refinadas/contidas em detalhes-chave (assinatura, estados ativos, sutilezas de foco/hover), sem virar estética neon genérica.
- Tipografia (via `next/font/google`):
  - Logo nome: `IM Fell English SC`
  - Logo subtítulo: `Cormorant Garamond`
  - Títulos de seção e cartões: `Bodoni Moda`
  - Rótulos, menu, capítulos em numerais romanos e botões: `Cinzel`
  - Texto corrido / estilo livro: `Diphylleia`
  - Assinatura manuscrita sob o retrato: `Splash`
  - Preços: garantir leitura cristalina com `tabular-nums` / `lining-nums` e peso/fonte bem legível (corrigindo a dificuldade de leitura da referência).
- Elementos icônicos a preservar e refinar:
  - Monograma MQ em SVG (M dentro do Q, lua crescente na cauda e estrela de 4 pontas).
  - Moldura oval barroca no retrato do Hero (a foto oficial é colorida; aplicar tratamento P&B com leve duotone prata/roxo via CSS para que trocas futuras no painel mantenham o visual).
  - Lua tripla em prata entre Hero e Sobre, divisores de ramo folhoso em prata, cantoneiras ornamentais no Jogo Anual e estrelas em formato de pentagrama nas avaliações.

## Régua de acabamento e performance
- Visual de alto nível primeiro: entregar um site bonito, moderno, atmosférico e muito bem acabado, com transições suaves, hierarquia limpa e detalhes gráficos cuidados.
- Não empobrecer o design tentando deixá-lo "minimalista pelado" sob pretexto de leveza. O site precisa rodar liso mesmo em hardware modesto pela engenharia certa (Server Components com cache e `revalidatePath('/')`, imagens otimizadas via `next/image`, SVGs enxutos, animações suaves em CSS via `transform`/`opacity`, sem Three.js nem libs pesadas desnecessárias), e não cortando beleza.

## Mobile First obrigatório
- O celular (360px a 430px) é a tela principal, tanto no site público quanto no `/admin` (a Maryana vai gerenciar o painel majoritariamente pelo celular).
- O desktop (1280px+) deve ser uma expansão bem composta e sofisticada, não um layout mobile esticado.
- Toda entrega visual precisa ser testada e refinada nos dois viewports.

## Problemas da referência antiga (PROIBIDO repetir)
1. Modal "Saiba mais" estreito e difícil de ler dentro do card (usar modal/sheet amplo, confortável e com boa rolagem interna).
2. Botão flutuante de WhatsApp cobrindo texto, botões ou rodapé no celular.
3. Menu mobile cortado ou em rolagem horizontal sem indicação (usar drawer limpo e acessível).
4. Texto justificado gerando hifenização excessiva e rios de espaço (sempre alinhado à esquerda, sem hifenização automática agressiva).
5. Contraste baixo em textos pequenos.
6. Fonte/estilização dos preços confusa ou difícil de ler.

## Arquitetura, dados e segurança
- Stack: Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Supabase (Postgres, Auth, Storage), Zod, Lucide React, Vercel (Hobby).
- Cache: página pública via Server Components cacheados; toda Server Action de escrita no `/admin` chama `revalidatePath('/')`.
- Feedbacks anônimos e moderados pelo `/admin`:
  - Substituir o fluxo antigo de WhatsApp por envio direto ao banco via Route Handler (`/api/feedback`) com validação Zod, honeypot anti-bot e status inicial obrigatório `'pending'`.
  - Nunca liberar `SELECT` público direto na tabela `feedbacks` nem expor `author_name_private` fora do `/admin`. A página pública lê apenas da view `public_feedbacks` (`status = 'approved'`, sem o campo de nome privado).
- Auth `/admin`: Supabase Auth com e-mail/senha, cadastro público desativado, autorização validada por `admin_users` + função SQL `public.is_admin()` em todas as políticas RLS.
- Categorias futuras ("pasta trancada"): `perfumes` e `banhos` entram com `status = 'coming_soon'`, exibidas como capítulos selados na home e destraváveis pelo `/admin`.
- Anti-pausa Supabase Free: rota `GET /api/keep-alive` (`force-dynamic`), protegida por `Authorization: Bearer <CRON_SECRET>`, gravando na tabela `keep_alive` via Cron Job da Vercel.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
