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

## Identidade visual base (grimório gótico/barroco contemporâneo — base monocromática com 10–15% ametista)
Manter o DNA autêntico de grimório gótico/barroco gravado em prata sobre preto profundo, com acabamento contemporâneo (grimório de 2026, sem cara de template dark SaaS genérico nem réplica quadrada de site antigo):
- Equilíbrio de paleta (base 85–90% monocromática + 10–15% ametista como identidade):
  - Fundo principal: `#050505`
  - Superfícies secundárias (Sobre, pranchas, caixas): `#090909` e `#0d0d0d` com textura sutil de papel escuro (`opacity: 0.035`, `pointer-events-none`)
  - Títulos: `#efefef`
  - Texto corrido: `#d4d4d4`
  - Texto secundário/metadados: `#ababab` (contraste AA confortável)
  - Prata viva: `#e4e4e4` | Prata envelhecida: `#c9c9c9`
  - Filetes/bordas: `rgba(201, 201, 201, 0.28)` (sutil) e `rgba(201, 201, 201, 0.55)` (destaque)
  - Ametista identitária (`#b39de6` e tom fechado `#7f68b8`): presente na medida (~10–15%) para marcar a identidade da Maryana sem dominar o site — usada na assinatura manuscrita sob o retrato, numerais romanos e marcadores `✦`, selo/badge das pastas "Em breve", estados ativos/hover/foco de botões, links e controles interativos, detalhes de ícones, brilho contido em pontos-chave (retrato/Jogo Anual) e aura sutil nas estrelas marcadas. Manter fundos principais, retratos (P&B fotográfico puro) e tipografia base rigorosamente monocromáticos.
- Geometria gótica contemporânea:
  - Cantos suaves e discretos (`6px` em botões/inputs/abas e `8px` em cartões/pranchas/modais — sem `rounded-xl`/`2xl` genérico e sem cantos quadradões secos), combinados com molduras duplas, filigranas barrocas e filetes duplos (`border-double`) com respiro e hierarquia limpa.
- Tipografia (via `next/font/google`):
  - Logo nome: `IM Fell English SC`
  - Logo subtítulo e preços: `Cormorant Garamond` (preços com `lining-nums tabular-nums` e peso firme)
  - Títulos de seção e cartões: `Bodoni Moda` (caixa alta com tracking elegante)
  - Rótulos, menu, capítulos em numerais romanos e botões: `Cinzel`
  - Texto corrido / estilo livro: `EB Garamond` (`17.5px–18px` mobile / `18.5px–19px` desktop, `line-height` ~`1.75`, medida confortável `max-w-[58ch]`). Textos editoriais longos (Hero, Sobre, Jogo Anual, respostas longas do FAQ e lembrete) usam justificado editorial com `lang="pt-BR"` e hifenização controlada (`hyphenate-limit-chars: 7 3 3`) onde a coluna comporta sem abrir rios; cartões, modal, listas e blocos estreitos ficam alinhados à esquerda sem hifenização.
  - Assinatura manuscrita sob o retrato: `Splash`
- Elementos icônicos a preservar e refinar:
  - Monograma MQ em SVG prata com toque ametista sutil na cauda lunar.
  - Moldura oval barroca em prata no retrato do Hero com foto em P&B fotográfico puro (`grayscale(1) contrast(1.08) brightness(0.97)`) e vinheta radial preta (sem tint roxo sobre o rosto).
  - Lua tripla elaborada em prata entre Hero e Sobre, divisores de ramo folhoso assimétrico em prata, cantoneiras barrocas + xilogravura noturna (montanhas, pinheiros, lua crescente e estrelas) no Jogo Anual e estrelas em formato de pentagrama invertido nas avaliações.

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
4. Texto justificado gerando hifenização excessiva e rios de espaço (usar justificado editorial controlado com `lang="pt-BR"` e `hyphenate-limit-chars` apenas onde a coluna comporta sem rios; cair para esquerda em blocos estreitos no mobile, cartões, modal e listas).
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
