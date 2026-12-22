-- Add 2 new sealed categories (trabalhos-espirituais, cursos) and refine sealed notes
-- without using the phrase "em breve".

update public.service_categories
set coming_soon_note = 'Preparos aromáticos autorais, reservados para abertura futura.'
where slug = 'perfumes';

update public.service_categories
set coming_soon_note = 'Banhos e combinações de ervas, reservados para abertura futura.'
where slug = 'banhos';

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
  (
    'trabalhos-espirituais',
    'Trabalhos Espirituais',
    null,
    'grid',
    'coming_soon',
    'Atendimentos e rituais específicos, disponíveis quando este capítulo for aberto.',
    6
  ),
  (
    'cursos',
    'Cursos',
    null,
    'grid',
    'coming_soon',
    'Estudos e formações em cartomancia, reservados para uma próxima etapa.',
    7
  )
on conflict (slug) do update set
  name = excluded.name,
  layout_type = excluded.layout_type,
  status = excluded.status,
  coming_soon_note = excluded.coming_soon_note,
  sort_order = excluded.sort_order;
