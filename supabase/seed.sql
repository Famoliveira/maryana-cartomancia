-- Seed literal oficial — Maryana d’Quitéria (Cartomancia & Oráculos)
-- Idempotente: pode ser executado mais de uma vez sem duplicar registros.

begin;

-- A) site_settings
insert into public.site_settings (
  id,
  brand_name,
  brand_subtitle,
  whatsapp_display,
  whatsapp_wa_me,
  instagram_pro_handle,
  instagram_pro_url,
  instagram_personal_handle,
  instagram_personal_url,
  hero_intro,
  hero_cta_primary,
  hero_cta_secondary,
  hero_wa_message,
  about_title,
  about_blocks,
  consultas_lede,
  metodos_lede,
  faq_reminder_title,
  faq_reminder_body,
  feedbacks_lede,
  feedbacks_empty_text,
  feedbacks_helper_text,
  contact_title,
  contact_body,
  contact_wa_message,
  floating_wa_message
)
values (
  1,
  'Maryana d’Quitéria',
  'Cartomancia & Oráculos',
  '+55 53 8121-0783',
  '5553981210783',
  '@maryanacartomancia',
  'https://www.instagram.com/maryanacartomancia/',
  '@maryanacenteno',
  'https://www.instagram.com/maryanacenteno/',
  $hero_intro$Seja bem-vinda(o)!

É um prazer receber você neste espaço.

Sou Maryana d’Quitéria e este site é dedicado ao meu trabalho com a cartomancia. Aqui, você poderá conhecer minhas formas de atendimento, entender um pouco mais sobre os oráculos e descobrir como funciona uma consulta comigo.

Eu acredito que cada história é única e merece ser ouvida com atenção e respeito. Por isso, quero que este também seja um espaço de acolhimento, onde você se sinta à vontade para compartilhar suas experiências, dúvidas e questões, sem receio de ser julgado.

Explore as páginas, conheça meu trabalho e fique à vontade para entrar em contato. Será um prazer acompanhar você em uma consulta.$hero_intro$,
  'Ver as consultas',
  'ou me chama no WhatsApp',
  'Oi! Vim pelo site e quero saber mais sobre as consultas de cartomancia.',
  'Um pouco sobre o meu trabalho',
  $about_blocks$[
    {
      "heading": "Cartomancia, estudo e orientação",
      "paragraphs": [
        "A cartomancia é uma forma de investigar situações, compreender acontecimentos e buscar orientação diante das questões que fazem parte da vida. Por meio das cartas, é possível observar diferentes aspectos de uma situação, reconhecer tendências, investigar sentimentos, intenções e influências, além de encontrar perspectivas que talvez ainda não tenham sido consideradas.",
        "Meu trabalho é dedicado a essas leituras. Cada consulta parte daquilo que você deseja compreender, seja uma dúvida pontual, uma questão que exige maior aprofundamento ou um tema específico da sua vida. As tiragens são escolhidas de acordo com a proposta do atendimento, respeitando o que cada método se propõe a investigar."
      ]
    },
    {
      "heading": "Como conduzo meu trabalho",
      "paragraphs": [
        "Acredito que uma boa leitura não se resume a apresentar o significado de algumas cartas ou a entregar uma resposta isolada. É importante observar como elas se relacionam, compreender o contexto da pergunta e desenvolver uma interpretação coerente com aquilo que está sendo investigado.",
        "Também acredito que nem todo futuro está sujeito à nossa vontade. Existem acontecimentos que não podemos modificar, assim como existem situações em que nossas atitudes podem fazer diferença. Por isso, vejo a cartomancia como uma ferramenta para compreender melhor o cenário que se apresenta, reconhecer tendências e obter direcionamento, sem tratar a consulta como uma promessa de que tudo pode ser controlado.",
        "As consultas podem ser objetivas ou aprofundadas, além de contarem com métodos específicos para diferentes assuntos. Cada modalidade possui uma proposta própria, e aqui você encontrará as informações necessárias para conhecer as opções e escolher aquela que melhor corresponde ao que procura."
      ]
    },
    {
      "heading": "Quem está por trás das cartas",
      "paragraphs": [
        "Meu nome é Maryana Centeno. Sou filha de Dona Maria Quitéria e Exu Caninana e iniciei minha caminhada religiosa aos 16 anos. Foi nesse período que também comecei meus estudos na cartomancia, aproximando minha vivência espiritual do interesse em conhecer os oráculos e suas diferentes formas de interpretação.",
        "Comecei a realizar atendimentos no início de 2026, inicialmente por valores simbólicos. Com o tempo, fui desenvolvendo meu trabalho, aprimorando minhas leituras e construindo as modalidades que ofereço atualmente.",
        "Desde o início, entendi que trabalhar com cartomancia exige mais do que afinidade com as cartas. É necessário estudar seus fundamentos, conhecer diferentes métodos e desenvolver a capacidade de interpretar cada leitura com atenção. Por isso, continuo investindo em cursos, estudos e no aperfeiçoamento das minhas técnicas."
      ]
    },
    {
      "heading": "Explore este espaço",
      "paragraphs": [
        "Este site reúne informações sobre meus atendimentos, as modalidades disponíveis e os métodos que utilizo. Também é um espaço para compartilhar conhecimentos sobre cartomancia e aproximar pessoas interessadas nesse universo.",
        "Fique à vontade para conhecer as seções, explorar as tiragens e entender melhor como funciona cada consulta."
      ]
    }
  ]$about_blocks$::jsonb,
  'As consultas estão organizadas por formato. Use o índice para ir direto a um grupo ou arraste para o lado; em cada cartão, “saiba mais” apresenta como a leitura funciona.',
  'Tiragens específicas, com estrutura própria e posições previamente estabelecidas para investigar uma situação ou aspecto particular. A diferença para as modalidades por área está explicada na pergunta 12 das dúvidas.',
  'Um último lembrete',
  $faq_reminder$A consulta é um espaço para apresentar suas dúvidas, curiosidades e questões sem precisar esconder aquilo que realmente deseja saber. Cada pessoa chega com uma história e uma intenção diferente, e isso merece ser recebido com respeito.

As cartas apresentam interpretações, tendências e possibilidades. Cabe a você decidir o que fazer com aquilo que encontra durante a leitura.$faq_reminder$,
  'A publicação é sempre anônima, exibindo apenas as estrelas e o comentário. Cada envio passa pela aprovação da Maryana antes de aparecer aqui.',
  'Os primeiros feedbacks aparecerão aqui.',
  'Seu feedback vai direto para a fila de aprovação da Maryana. Se quiser informar seu nome, ele fica visível apenas para ela internamente e nunca é publicado no site.',
  'Antes de agendar',
  'Se ainda houver dúvidas sobre qual leitura escolher, é possível conversar pelo WhatsApp antes de confirmar o agendamento e apresentar a situação que se deseja investigar.',
  'Oi! Vim pelo site e quero conversar sobre uma consulta de cartomancia.',
  'Oi! Vim pelo site e quero agendar uma consulta de cartomancia.'
)
on conflict (id) do update set
  brand_name = excluded.brand_name,
  brand_subtitle = excluded.brand_subtitle,
  whatsapp_display = excluded.whatsapp_display,
  whatsapp_wa_me = excluded.whatsapp_wa_me,
  instagram_pro_handle = excluded.instagram_pro_handle,
  instagram_pro_url = excluded.instagram_pro_url,
  instagram_personal_handle = excluded.instagram_personal_handle,
  instagram_personal_url = excluded.instagram_personal_url,
  hero_intro = excluded.hero_intro,
  hero_cta_primary = excluded.hero_cta_primary,
  hero_cta_secondary = excluded.hero_cta_secondary,
  hero_wa_message = excluded.hero_wa_message,
  about_title = excluded.about_title,
  about_blocks = excluded.about_blocks,
  consultas_lede = excluded.consultas_lede,
  metodos_lede = excluded.metodos_lede,
  faq_reminder_title = excluded.faq_reminder_title,
  faq_reminder_body = excluded.faq_reminder_body,
  feedbacks_lede = excluded.feedbacks_lede,
  feedbacks_empty_text = excluded.feedbacks_empty_text,
  feedbacks_helper_text = excluded.feedbacks_helper_text,
  contact_title = excluded.contact_title,
  contact_body = excluded.contact_body,
  contact_wa_message = excluded.contact_wa_message,
  floating_wa_message = excluded.floating_wa_message;

-- B) service_categories
insert into public.service_categories (
  slug,
  name,
  subtitle,
  layout_type,
  status,
  coming_soon_note,
  sort_order
)
values
  ('consultas', 'Consultas e valores', null, 'carousel', 'active', null, 1),
  ('jogo-anual', 'Jogo Anual', '2027', 'featured', 'active', null, 2),
  ('metodos-tematicos', 'Métodos temáticos', null, 'grid', 'active', null, 3),
  ('perfumes', 'Perfumes', null, 'grid', 'coming_soon', 'Preparos aromáticos autorais, reservados para abertura futura.', 4),
  ('banhos', 'Banhos', null, 'grid', 'coming_soon', 'Banhos e combinações de ervas, reservados para abertura futura.', 5),
  ('trabalhos-espirituais', 'Trabalhos Espirituais', null, 'grid', 'coming_soon', 'Atendimentos e rituais específicos, disponíveis quando este capítulo for aberto.', 6),
  ('cursos', 'Cursos', null, 'grid', 'coming_soon', 'Estudos e formações em cartomancia, reservados para uma próxima etapa.', 7)
on conflict (slug) do update set
  name = excluded.name,
  subtitle = excluded.subtitle,
  layout_type = excluded.layout_type,
  status = excluded.status,
  coming_soon_note = excluded.coming_soon_note,
  sort_order = excluded.sort_order;

-- C, D, E) services
do $$
declare
  cat_consultas uuid;
  cat_jogo_anual uuid;
  cat_metodos uuid;
begin
  select id into cat_consultas from public.service_categories where slug = 'consultas';
  select id into cat_jogo_anual from public.service_categories where slug = 'jogo-anual';
  select id into cat_metodos from public.service_categories where slug = 'metodos-tematicos';

  -- C) Categoria consultas (9 itens)
  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Pergunta objetiva') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, example_text, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Pergunta objetiva',
      'Objetivas',
      1500,
      $t$Uma pergunta objetiva na cartomancia é uma pergunta única, clara e específica, que busca uma resposta direcionada a determinada dúvida ou situação. Nesse formato, a leitura se limita ao que foi perguntado, sem explorar outras questões relacionadas ou aprofundar aspectos que não fazem parte da pergunta inicial.

É importante entender que uma resposta objetiva não significa necessariamente receber apenas um "sim" ou "não". A interpretação pode trazer um aconselhamento, uma orientação ou alguma informação complementar que ajude a compreender melhor a resposta apresentada. Entretanto, tudo isso permanece dentro do contexto da pergunta, sem se estender para outros assuntos.$t$,
      $t$Imagine que você pergunte: "Vou conseguir a vaga de emprego na empresa X?"

A resposta pode indicar tendências favoráveis à contratação, apontar a importância de demonstrar mais confiança durante a entrevista e trazer uma orientação sobre como se posicionar. Porém, a leitura não irá investigar quais outras oportunidades profissionais podem surgir, como está seu caminho financeiro ou quais áreas de trabalho seriam mais adequadas para você.$t$,
      'Oi! Vim pelo site e quero agendar a Pergunta objetiva (R$ 15). Pode me passar os próximos passos?',
      1
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = '3 perguntas objetivas') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      '3 perguntas objetivas',
      'Objetivas',
      4000,
      'Este é um combo de 3 perguntas objetivas, feito para dar um desconto e facilitar para quem quer pegar mais de 1 pergunta avulsa.',
      'Oi! Vim pelo site e quero agendar as 3 perguntas objetivas (R$ 40). Pode me passar os próximos passos?',
      2
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Pergunta aprofundada') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, example_text, positions_list, note_text, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Pergunta aprofundada',
      'Aprofundadas',
      2500,
      $t$Uma pergunta aprofundada na cartomancia é uma pergunta que permite explorar uma situação de maneira mais ampla e detalhada. Diferentemente de uma pergunta objetiva, ela não busca apenas uma resposta pontual, mas compreender diferentes aspectos que envolvem determinada questão.

Nesse formato, uma única pergunta pode abrir espaço para investigar várias questões relacionadas, como sentimentos, intenções, influências, obstáculos, possibilidades, tendências e aconselhamentos.$t$,
      $t$Imagine que você queira compreender sua situação amorosa com uma pessoa específica.

Em vez de perguntar apenas “Essa pessoa tem interesse amoroso em mim?”, você pode optar por uma investigação mais aprofundada, buscando compreender:$t$,
      '["Quais são os sentimentos dessa pessoa por mim?","Quais são suas intenções em relação a mim?","Como ela enxerga nossa relação?","Existem fatores que dificultam uma aproximação?","Quais são as tendências para o desenvolvimento dessa relação?","Como devo me posicionar diante dessa situação?"]'::jsonb,
      'A proposta é construir uma visão mais completa sobre o assunto, permitindo que as cartas apresentem diferentes perspectivas que talvez não fossem contempladas em uma pergunta pontual.',
      'Oi! Vim pelo site e quero agendar a Pergunta aprofundada (R$ 25). Pode me passar os próximos passos?',
      3
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = '3 perguntas aprofundadas') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      '3 perguntas aprofundadas',
      'Aprofundadas',
      6500,
      'Este é um combo de 3 perguntas aprofundadas, feito para dar um desconto e facilitar para quem quer pegar mais de 1 pergunta avulsa.',
      'Oi! Vim pelo site e quero agendar as 3 perguntas aprofundadas (R$ 65). Pode me passar os próximos passos?',
      4
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Amoroso') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Amoroso',
      'Áreas',
      5500,
      $t$Uma leitura de campo amoroso é uma consulta voltada a investigar a vida afetiva do consulente de maneira ampla, sem necessariamente estar relacionada a uma pessoa específica.

A proposta é compreender como está seu campo amoroso no momento, quais tendências se apresentam para sua vida afetiva e quais aspectos podem estar influenciando suas experiências e relações.

Durante a leitura, podem ser investigadas questões como:$t$,
      '["Como está sua vida amorosa atualmente?","Quais padrões afetivos podem estar se repetindo?","Existem bloqueios ou questões emocionais que merecem atenção?","O que as cartas apontam sobre novas possibilidades amorosas?","Existem tendências de conhecer alguém ou iniciar um relacionamento?","Que tipo de pessoa ou relação tende a se aproximar?","O que você precisa compreender ou trabalhar para construir relações mais saudáveis?","Quais são as tendências para sua vida amorosa nos próximos meses?"]'::jsonb,
      'Oi! Vim pelo site e quero agendar a leitura de campo amoroso (R$ 55). Pode me passar os próximos passos?',
      5
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Financeiro') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Financeiro',
      'Áreas',
      5500,
      $t$Uma leitura de campo financeiro é uma consulta voltada a investigar a vida financeira do consulente de maneira ampla, buscando compreender sua situação atual, as tendências para o futuro e os fatores que podem influenciar sua estabilidade e crescimento financeiro.

A proposta é oferecer um panorama sobre sua relação com o dinheiro, suas oportunidades e os caminhos que podem favorecer ou dificultar sua prosperidade.

Durante a leitura, podem ser investigadas questões como:$t$,
      '["Como está seu campo financeiro atualmente?","Quais são as tendências para sua vida financeira nos próximos meses?","Existem oportunidades de crescimento ou novas fontes de renda?","Quais situações ou comportamentos podem estar dificultando sua prosperidade?","Como estão as possibilidades de crescimento profissional e financeiro?","Existem caminhos favoráveis para alcançar maior estabilidade?","O que merece sua atenção neste momento em relação ao dinheiro?","Quais orientações as cartas oferecem para melhorar sua organização e vida financeira?"]'::jsonb,
      'Oi! Vim pelo site e quero agendar a leitura de campo financeiro (R$ 55). Pode me passar os próximos passos?',
      6
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Saúde') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, positions_list, note_text, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Saúde',
      'Áreas',
      5500,
      $t$Uma leitura de campo da saúde é uma consulta voltada a observar, dentro da perspectiva simbólica e interpretativa da cartomancia, aspectos relacionados ao bem-estar físico, emocional e energético do consulente.

A proposta é oferecer uma reflexão sobre o momento atual, identificar questões que merecem atenção e apresentar orientações sobre o autocuidado.

Durante a leitura, podem ser exploradas questões como:$t$,
      '["Como está meu campo de saúde e bem-estar neste momento?","Quais aspectos da minha rotina merecem mais atenção?","Existem sinais de sobrecarga emocional ou estresse que precisam ser considerados?","O que posso melhorar em relação ao meu autocuidado?","Quais tendências aparecem para meu bem-estar nos próximos meses?","Que orientações as cartas oferecem para cuidar melhor de mim?"]'::jsonb,
      'Uma observação importante: a cartomancia não diagnostica doenças, identifica condições clínicas ou substitui avaliações médicas e psicológicas. As cartas podem servir como instrumento de reflexão e direcionamento, mas questões de saúde devem sempre ser acompanhadas por profissionais habilitados.',
      'Oi! Vim pelo site e quero agendar a leitura de campo da saúde (R$ 55). Pode me passar os próximos passos?',
      7
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Espiritualidade') then
    insert into public.services (
      category_id, title, group_label, price_cents, full_description, positions_list, note_text, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Espiritualidade',
      'Áreas',
      5500,
      $t$Uma leitura de campo espiritual é uma consulta voltada a investigar a vida espiritual do consulente, buscando compreender seu momento atual, suas experiências, sua relação com a espiritualidade e os aspectos que podem merecer maior atenção nesse caminho.

A proposta é oferecer um panorama sobre seu desenvolvimento espiritual, suas percepções e possíveis questões que estejam influenciando sua vivência espiritual.

Durante a leitura, podem ser exploradas questões como:$t$,
      '["Como está meu campo espiritual atualmente?","Como está meu desenvolvimento espiritual?","Existem aspectos da minha espiritualidade que preciso compreender melhor?","Quais habilidades ou sensibilidades espirituais merecem atenção?","Existem bloqueios ou dificuldades que estejam interferindo na minha vivência espiritual?","Como posso fortalecer minha conexão com minha espiritualidade?","Quais caminhos ou práticas podem contribuir para meu desenvolvimento?","Que orientações as cartas oferecem para meu momento espiritual?"]'::jsonb,
      'Vale lembrar que a leitura oferece interpretações dentro da prática da cartomancia, não sendo uma confirmação de dons, manifestações espirituais ou influências sobrenaturais.',
      'Oi! Vim pelo site e quero agendar a leitura de campo espiritual (R$ 55). Pode me passar os próximos passos?',
      8
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_consultas and title = 'Mesa completa') then
    insert into public.services (
      category_id, title, group_label, duration_label, price_cents, full_description, example_text, whatsapp_message, sort_order
    ) values (
      cat_consultas,
      'Mesa completa',
      'Mesa completa',
      '1h30',
      10700,
      $t$A mesa completa é a leitura mais ampla, com duração de 1h30. Nesse formato, em vez de se limitar a uma única pergunta ou a uma área específica, a leitura observa o panorama geral do momento, passando pelas diferentes áreas e pelos assuntos que pedem mais atenção.

Durante a consulta, é possível apresentar dúvidas e situações de diferentes áreas, e a interpretação procura relacionar os aspectos que aparecem, indicando tendências, aconselhamentos e pontos que merecem cuidado. É o formato indicado para quando a dúvida não é uma só e a proposta é compreender o conjunto, e não apenas uma parte dele.$t$,
      $t$Imagine um momento de mudanças em várias áreas ao mesmo tempo, como uma decisão no trabalho, questões na vida amorosa e dúvidas sobre o caminho espiritual.

A leitura pode olhar para cada um desses assuntos dentro do panorama geral, ajudando a compreender como eles se relacionam neste momento. Porém, mesmo sendo a leitura mais completa, ela continua sendo uma interpretação das cartas: apresenta tendências e possibilidades, e as decisões seguem sendo de quem consulta.$t$,
      'Oi! Vim pelo site e quero agendar a Mesa completa de 1h30 (R$ 107). Pode me passar os próximos passos?',
      9
    );
  end if;

  -- D) Categoria jogo-anual (1 item)
  if not exists (select 1 from public.services where category_id = cat_jogo_anual and title = 'Jogo Anual 2027') then
    insert into public.services (
      category_id, title, price_cents, price_note, full_description, cta_label, whatsapp_message, sort_order
    ) values (
      cat_jogo_anual,
      'Jogo Anual 2027',
      7700,
      'uma leitura ampla do ano',
      'O Jogo Anual é uma leitura voltada a observar **2027 de maneira ampla**: os temas que tendem a marcar o ano, os momentos que pedem mais atenção e os caminhos que podem se abrir. A proposta é oferecer um panorama para compreender melhor o período e refletir sobre onde direcionar a própria energia.',
      'Quero meu Jogo Anual',
      'Oi! Vim pelo site e quero agendar o Jogo Anual de 2027 (R$ 77). Pode me passar os próximos passos?',
      1
    );
  end if;

  -- E) Categoria metodos-tematicos (9 itens)
  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Amor próprio') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Amor próprio',
      3500,
      'Investiga a maneira como você se enxerga e os aspectos que podem ser valorizados ou desenvolvidos.',
      '["Suas qualidades","Seu verdadeiro eu","Suas dificuldades","Aspectos a valorizar e desenvolver"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Amor próprio (R$ 35). Pode me passar os próximos passos?',
      1
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Portal da prosperidade') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Portal da prosperidade',
      3500,
      'Investiga aspectos profissionais e financeiros, crenças e possíveis bloqueios relacionados ao dinheiro.',
      '["Aspectos profissionais e financeiros","Crenças e possíveis bloqueios sobre dinheiro","Caminhos para desenvolver a prosperidade","Estabilidade financeira","Oportunidades disponíveis"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Portal da prosperidade (R$ 35). Pode me passar os próximos passos?',
      2
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Ficar ou partir') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Ficar ou partir',
      3500,
      'Ajuda a analisar uma situação de escolha, explorando os caminhos de permanecer ou partir.',
      '["Cenário atual","Motivos para permanecer","Motivos para partir","Possíveis experiências ao ficar","Possíveis experiências ao partir","Tendências futuras e aconselhamento"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Ficar ou partir (R$ 35). Pode me passar os próximos passos?',
      3
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Sexualidade bloqueada') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Sexualidade bloqueada',
      4500,
      'Busca compreender possíveis dificuldades emocionais relacionadas à vivência da sexualidade.',
      '["Possíveis dificuldades emocionais","Percepção sobre essa área","Fatores que podem estar interferindo","Caminhos para trabalhar essas questões"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Sexualidade bloqueada (R$ 45). Pode me passar os próximos passos?',
      4
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Método da Lua') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Método da Lua',
      3500,
      'Direciona a leitura para o campo emocional e para as questões que precisam ser trabalhadas.',
      '["Emoções predominantes","Medos","Desejos e necessidades emocionais","Questões que precisam ser trabalhadas","Aconselhamento emocional"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o Método da Lua (R$ 35). Pode me passar os próximos passos?',
      5
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Aparência') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Aparência',
      3000,
      'Investiga a imagem transmitida, como a aparência pode ser percebida e a maneira de se enxergar.',
      '["A imagem que você transmite","Como sua aparência pode ser percebida","Como você se enxerga","Aspectos que podem ser valorizados ou desenvolvidos"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Aparência (R$ 30). Pode me passar os próximos passos?',
      6
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Método da mentira') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Método da mentira',
      3000,
      'Investiga uma situação em que existe dúvida sobre a sinceridade de alguém. Não deve ser entendido como comprovação factual de que alguém está mentindo.',
      '["A aparência apresentada","Aspectos que podem estar ocultos","Possíveis motivações por trás da conduta"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o Método da mentira (R$ 30). Pode me passar os próximos passos?',
      7
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Análise de sonhos') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Análise de sonhos',
      3500,
      'Explora os possíveis significados simbólicos de um sonho e os aprendizados que podem ser extraídos dessa experiência.',
      '["Possíveis significados simbólicos","Raízes do sonho","O que ele pode estar tentando comunicar","Aprendizados que podem ser extraídos"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Análise de sonhos (R$ 35). Pode me passar os próximos passos?',
      8
    );
  end if;

  if not exists (select 1 from public.services where category_id = cat_metodos and title = 'Alma gêmea') then
    insert into public.services (
      category_id, title, price_cents, short_description, positions_list, whatsapp_message, sort_order
    ) values (
      cat_metodos,
      'Alma gêmea',
      4000,
      'Explora questões relacionadas à ideia de uma conexão amorosa significativa e a uma possível pessoa.',
      '["Características dessa possível pessoa","Circunstâncias de encontro","Afinidades","Desafios","Desenvolvimento da relação"]'::jsonb,
      'Oi! Vim pelo site e quero agendar o método Alma gêmea (R$ 40). Pode me passar os próximos passos?',
      9
    );
  end if;
end $$;

-- F) faq_items (12 itens literais)
do $$
begin
  if not exists (select 1 from public.faq_items where question = 'Como funciona uma consulta?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Como funciona uma consulta?',
      $t$A consulta acontece a partir das suas dúvidas, curiosidades ou situações que deseja explorar. Você apresenta os assuntos que gostaria de abordar e, a partir deles, são realizadas as tiragens e interpretações com o oráculo escolhido.

Cada leitura segue uma condução própria, considerando as perguntas, as cartas que aparecem e os diferentes aspectos da situação. Durante o atendimento, você pode acompanhar as interpretações e esclarecer suas dúvidas.$t$,
      1
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Preciso preparar minhas perguntas antes da consulta?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Preciso preparar minhas perguntas antes da consulta?',
      $t$Não é obrigatório, mas pode ajudar. Você pode chegar com perguntas prontas, uma situação específica ou até mesmo sem saber exatamente por onde começar.

Se preferir, podemos organizar os assuntos durante o atendimento. O importante é que você se sinta à vontade para apresentar aquilo que realmente deseja saber.$t$,
      2
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Sobre quais assuntos posso perguntar?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Sobre quais assuntos posso perguntar?',
      $t$As consultas podem abordar diversos aspectos da vida, como relacionamentos, sentimentos, vida amorosa, sexualidade, amizades, família, trabalho, dinheiro, estudos, espiritualidade e questões pessoais.

Você não precisa limitar suas perguntas a assuntos considerados sérios ou profundos. Curiosidades, dúvidas cotidianas e situações específicas também podem fazer parte de uma leitura.$t$,
      3
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Posso fazer perguntas íntimas, indiscretas ou consideradas constrangedoras?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Posso fazer perguntas íntimas, indiscretas ou consideradas constrangedoras?',
      $t$Sim. Você não precisa sentir vergonha de apresentar uma dúvida por considerá-la íntima, curiosa ou até mesmo um pouco indiscreta.

Perguntas sobre desejo, atração, intimidade, vida sexual, sentimentos e comportamentos podem fazer parte de uma consulta. Por exemplo: querer saber se alguém sente atração por você ou como pode ser a intimidade entre vocês são curiosidades que podem surgir durante uma leitura.

O atendimento deve ser conduzido sem constrangimentos ou julgamentos desnecessários, respeitando os limites estabelecidos para o trabalho.$t$,
      4
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Posso fazer perguntas sobre outra pessoa?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Posso fazer perguntas sobre outra pessoa?',
      $t$Sim. É possível direcionar perguntas a respeito de outras pessoas, especialmente quando envolvem relacionamentos, sentimentos, intenções, comportamentos e situações que despertam sua curiosidade.

É importante lembrar, porém, que uma interpretação das cartas não constitui comprovação de fatos, pensamentos ou acontecimentos privados. As respostas devem ser compreendidas dentro da natureza interpretativa da cartomancia.$t$,
      5
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'As cartas conseguem prever o futuro?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'As cartas conseguem prever o futuro?',
      $t$As cartas podem apresentar tendências, possibilidades e acontecimentos futuros. Acredito que existam caminhos que podem ser modificados pelas nossas escolhas, assim como acredito na possibilidade de acontecimentos que já estejam determinados e que, independentemente das nossas atitudes, venham a se concretizar.

Na minha visão, o baralho não erra em suas mensagens; entretanto, a interpretação humana está sujeita a falhas. Uma leitura pode ser compreendida de maneira equivocada, assim como diferentes aspectos de uma situação podem não ser percebidos naquele momento.

Essa é uma perspectiva pessoal sobre a cartomancia, e não uma verdade absoluta que espero que todos compartilhem. Por isso, procuro conduzir cada consulta com responsabilidade, reconhecendo tanto aquilo em que acredito quanto os limites da interpretação.$t$,
      6
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Posso fazer perguntas de sim ou não? E várias perguntas na mesma consulta?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Posso fazer perguntas de sim ou não? E várias perguntas na mesma consulta?',
      $t$Sim. Perguntas objetivas, de sim ou não, podem ser utilizadas nas tiragens, assim como perguntas mais abertas e detalhadas.

A quantidade de perguntas depende da modalidade de atendimento contratada. Quando existem várias dúvidas, podemos organizá-las por assunto e aprofundar os pontos mais importantes, respeitando o tempo previsto para a consulta.$t$,
      7
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Posso repetir uma pergunta ou fazer outra consulta sobre o mesmo assunto?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Posso repetir uma pergunta ou fazer outra consulta sobre o mesmo assunto?',
      $t$Você pode retornar a um assunto já consultado, especialmente quando houve mudanças, novos acontecimentos ou circunstâncias que justifiquem uma nova leitura.

Entretanto, repetir a mesma pergunta diversas vezes, sem que exista qualquer mudança na situação, pode gerar interpretações confusas e dificultar a compreensão da leitura. O ideal é considerar o contexto e o intervalo entre os atendimentos.$t$,
      8
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'As informações compartilhadas durante a consulta são confidenciais?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'As informações compartilhadas durante a consulta são confidenciais?',
      $t$Sim. As informações pessoais compartilhadas durante o atendimento devem ser tratadas com discrição e cuidado, sem divulgação indevida.

A Lei Geral de Proteção de Dados (Lei nº 13.709/2018), conhecida como LGPD, estabelece regras para a coleta, o uso, o armazenamento e o compartilhamento de dados pessoais. Isso significa que essas informações devem ser utilizadas de maneira adequada, transparente e segura.$t$,
      9
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'A cartomancia substitui acompanhamento médico, psicológico, jurídico ou financeiro?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'A cartomancia substitui acompanhamento médico, psicológico, jurídico ou financeiro?',
      $t$Não. A cartomancia não substitui o trabalho de profissionais especializados, mas isso não significa que não possa oferecer um direcionamento em questões relacionadas a essas áreas.

Em determinadas situações, a leitura pode ajudar a identificar tendências e caminhos que merecem ser considerados. Por exemplo, alguém que esteja enfrentando um problema de saúde, já tenha buscado ajuda e ainda não saiba a qual profissional recorrer pode consultar as cartas para investigar tendências relacionadas ao tipo de especialista que seria interessante procurar.

É importante compreender, porém, que esse tipo de orientação não constitui diagnóstico, indicação médica ou garantia de resultado. Trata-se de um trabalho complementar, que deve caminhar junto ao acompanhamento dos profissionais responsáveis.

Da mesma forma, se durante uma consulta surgir a necessidade de procurar um médico, psicólogo, terapeuta, advogado ou outro especialista, essa recomendação será sempre feita. Acredito que a cartomancia pode dialogar com diferentes áreas de conhecimento, desde que seus limites sejam respeitados e que o bem-estar da pessoa permaneça em primeiro lugar.$t$,
      10
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Como funcionam os agendamentos, pagamentos e cancelamentos?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Como funcionam os agendamentos, pagamentos e cancelamentos?',
      $t$As informações sobre valores, modalidades de atendimento, duração, disponibilidade e formas de pagamento são apresentadas antes da confirmação do agendamento.

Caso precise cancelar ou remarcar, a solicitação deverá ser feita antes do início da consulta ou, nos atendimentos realizados por envio de leitura, antes que o material seja preparado e enviado.

Por se tratar de um serviço personalizado, que envolve tempo, dedicação e trabalho interpretativo, após a realização da consulta ou o envio da leitura não é possível desfazer o atendimento ou solicitar seu cancelamento simplesmente por mudança de ideia.

Essa condição não afasta os direitos previstos na legislação, inclusive aqueles relacionados ao direito de arrependimento, quando aplicáveis, ou a eventuais problemas na prestação do serviço.

As condições de remarcação e reembolso são informadas previamente, respeitando o Código de Defesa do Consumidor (Lei nº 8.078/1990).$t$,
      11
    );
  end if;

  if not exists (select 1 from public.faq_items where question = 'Qual é a diferença entre as modalidades por área e as tiragens específicas?') then
    insert into public.faq_items (question, answer, sort_order) values (
      'Qual é a diferença entre as modalidades por área e as tiragens específicas?',
      $t$As modalidades por área e as tiragens específicas possuem propostas diferentes dentro da cartomancia. Embora ambas possam abordar assuntos semelhantes, elas não funcionam exatamente da mesma maneira.

### Modalidades por área

As modalidades por área são consultas organizadas de acordo com o setor da vida que o consulente deseja investigar. Elas oferecem uma abordagem mais abrangente sobre determinado aspecto da vida, permitindo observar diferentes questões relacionadas àquele campo.

Por exemplo:

- **Campo amoroso:** investiga a vida afetiva, os relacionamentos, os padrões emocionais, as possibilidades amorosas e as tendências para essa área.
- **Campo financeiro:** aborda a situação financeira, oportunidades de crescimento, estabilidade, dificuldades e possibilidades relacionadas ao dinheiro.
- **Campo da saúde:** observa aspectos relacionados ao bem-estar físico, emocional e energético, sempre respeitando os limites da cartomancia e sem substituir avaliações médicas ou psicológicas.
- **Campo espiritual:** investiga a vivência espiritual, o desenvolvimento pessoal nesse campo, as sensibilidades, as dificuldades e os caminhos de desenvolvimento espiritual.

A proposta dessas modalidades é oferecer um panorama mais amplo sobre a área escolhida, sem necessariamente seguir um roteiro rígido de perguntas ou posições de cartas.

### Tiragens específicas

As tiragens específicas, por outro lado, são métodos desenvolvidos para investigar uma situação, necessidade ou aspecto particular da vida. Cada tiragem possui uma estrutura própria, com posições de cartas previamente estabelecidas, e cada posição representa uma pergunta ou dimensão diferente daquilo que está sendo investigado.

Alguns exemplos são:

- **Amor-próprio:** investiga a maneira como você se enxerga, suas qualidades, seu verdadeiro eu, suas dificuldades e os aspectos que precisa aprender a valorizar ou desenvolver.
- **Ficar ou partir:** ajuda a analisar uma situação de escolha, explorando o cenário atual, os motivos para permanecer ou partir, as possíveis experiências de cada caminho e as tendências futuras acompanhadas de aconselhamento.
- **Portal da prosperidade:** investiga aspectos profissionais e financeiros, crenças e possíveis bloqueios relacionados ao dinheiro, caminhos para desenvolver a prosperidade, estabilidade financeira e oportunidades disponíveis.
- **Sexualidade bloqueada:** busca compreender possíveis dificuldades emocionais relacionadas à vivência da sexualidade, a percepção que o consulente possui sobre essa área, fatores que podem estar interferindo e caminhos para trabalhar essas questões.
- **Análise de sonhos:** explora os possíveis significados simbólicos de um sonho, suas raízes, aquilo que ele pode estar tentando comunicar e os aprendizados que podem ser extraídos dessa experiência.
- **Método da mentira:** investiga uma situação em que existe dúvida sobre a sinceridade de alguém, explorando a aparência apresentada, aspectos que podem estar ocultos e possíveis motivações por trás de determinada conduta. Não deve ser entendido como uma comprovação factual de que alguém está mentindo.
- **Alma gêmea:** explora questões relacionadas à ideia de uma conexão amorosa significativa, como características dessa possível pessoa, circunstâncias de encontro, afinidades, desafios e desenvolvimento da relação.
- **Aparência:** investiga a imagem que você transmite, como a aparência pode ser percebida, a maneira como você se enxerga e aspectos que podem ser valorizados ou desenvolvidos.
- **Método da Lua:** direciona a leitura para o campo emocional, investigando emoções predominantes, medos, desejos, necessidades emocionais, questões que precisam ser trabalhadas e aconselhamentos.

### Na prática, qual é a diferença?

Imagine que você queira consultar as cartas sobre sua vida financeira.

Ao escolher a modalidade de campo financeiro, a proposta será observar sua vida financeira de maneira mais abrangente, identificando tendências, dificuldades, oportunidades e orientações relacionadas a esse setor da sua vida.

Já ao escolher uma tiragem específica, como o Portal da Prosperidade, você estará optando por um método com posições previamente definidas, que direcionam a interpretação para questões particulares, como suas crenças sobre dinheiro, possíveis bloqueios, estabilidade e oportunidades profissionais.

As duas modalidades podem abordar o mesmo assunto, mas por perspectivas diferentes. Uma oferece um panorama de determinada área da vida, enquanto a outra segue uma estrutura específica para investigar aspectos previamente delimitados.

É importante destacar que uma modalidade não é necessariamente melhor ou mais completa que a outra. A escolha depende do que o consulente deseja compreender e do tipo de investigação que procura.$t$,
      12
    );
  end if;
end $$;

-- G) feedbacks: intencionalmente vazio (0 registros)

-- keep_alive: linha inicial de controle
insert into public.keep_alive (id, last_ping_at)
values (1, now())
on conflict (id) do nothing;

commit;
