-- Initial schema for Maryana d'Quitéria (Cartomancia & Oráculos)

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null,
  brand_subtitle text not null,
  whatsapp_display text not null,
  whatsapp_wa_me text not null,
  instagram_pro_handle text not null,
  instagram_pro_url text not null,
  instagram_personal_handle text not null,
  instagram_personal_url text not null,
  hero_intro text not null default '',
  hero_cta_primary text not null default '',
  hero_cta_secondary text not null default '',
  hero_wa_message text not null default '',
  hero_image_url text,
  about_title text not null default '',
  about_blocks jsonb not null default '[]'::jsonb,
  consultas_lede text not null default '',
  metodos_lede text not null default '',
  faq_reminder_title text not null default '',
  faq_reminder_body text not null default '',
  feedbacks_lede text not null default '',
  feedbacks_empty_text text not null default '',
  feedbacks_helper_text text not null default '',
  contact_title text not null default '',
  contact_body text not null default '',
  contact_wa_message text not null default '',
  floating_wa_message text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  subtitle text,
  description text,
  layout_type text not null default 'grid' check (layout_type in ('carousel', 'featured', 'grid')),
  status text not null default 'active' check (status in ('active', 'coming_soon', 'hidden')),
  coming_soon_note text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.service_categories(id) on delete cascade,
  title text not null,
  group_label text,
  price_cents integer not null check (price_cents >= 0),
  price_note text,
  duration_label text,
  short_description text,
  full_description text,
  example_text text,
  positions_list jsonb not null default '[]'::jsonb,
  note_text text,
  cta_label text,
  whatsapp_message text,
  image_url text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create index if not exists services_category_sort_idx
  on public.services (category_id, sort_order);

create table if not exists public.faq_items (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create index if not exists faq_items_sort_idx
  on public.faq_items (sort_order);

create table if not exists public.feedbacks (
  id uuid primary key default gen_random_uuid(),
  rating smallint not null check (rating between 1 and 5),
  comment text not null,
  author_name_private text,
  service_tag text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  approved_at timestamptz
);

create index if not exists feedbacks_status_approved_idx
  on public.feedbacks (status, approved_at desc nulls last, created_at desc);

-- Intentionally runs without security_invoker so anon/authenticated can read
-- approved anonymous feedbacks without having direct SELECT access on feedbacks.
create or replace view public.public_feedbacks as
select
  id,
  rating,
  comment,
  service_tag,
  approved_at
from public.feedbacks
where status = 'approved'
order by approved_at desc nulls last, created_at desc;

create table if not exists public.keep_alive (
  id integer primary key default 1 check (id = 1),
  last_ping_at timestamptz not null default now()
);

-- updated_at triggers
drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

drop trigger if exists service_categories_set_updated_at on public.service_categories;
create trigger service_categories_set_updated_at
  before update on public.service_categories
  for each row execute function public.set_updated_at();

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists faq_items_set_updated_at on public.faq_items;
create trigger faq_items_set_updated_at
  before update on public.faq_items
  for each row execute function public.set_updated_at();

-- Enable RLS on all tables
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.faq_items enable row level security;
alter table public.feedbacks enable row level security;
alter table public.keep_alive enable row level security;

-- Revoke direct privileges on restricted tables
revoke all on public.admin_users from anon;
revoke all on public.feedbacks from anon;
revoke all on public.keep_alive from anon, authenticated;

-- Allow public reads on public_feedbacks view only
grant select on public.public_feedbacks to anon, authenticated;

-- admin_users policies
create policy "admin_users_select_self_or_admin"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

create policy "admin_users_insert_admin"
  on public.admin_users
  for insert
  to authenticated
  with check (public.is_admin());

create policy "admin_users_update_admin"
  on public.admin_users
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "admin_users_delete_admin"
  on public.admin_users
  for delete
  to authenticated
  using (public.is_admin());

-- site_settings policies
create policy "site_settings_select_public"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

create policy "site_settings_insert_admin"
  on public.site_settings
  for insert
  to authenticated
  with check (public.is_admin());

create policy "site_settings_update_admin"
  on public.site_settings
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "site_settings_delete_admin"
  on public.site_settings
  for delete
  to authenticated
  using (public.is_admin());

-- service_categories policies
create policy "service_categories_select_public"
  on public.service_categories
  for select
  to anon, authenticated
  using (true);

create policy "service_categories_insert_admin"
  on public.service_categories
  for insert
  to authenticated
  with check (public.is_admin());

create policy "service_categories_update_admin"
  on public.service_categories
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "service_categories_delete_admin"
  on public.service_categories
  for delete
  to authenticated
  using (public.is_admin());

-- services policies
create policy "services_select_public"
  on public.services
  for select
  to anon, authenticated
  using (true);

create policy "services_insert_admin"
  on public.services
  for insert
  to authenticated
  with check (public.is_admin());

create policy "services_update_admin"
  on public.services
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "services_delete_admin"
  on public.services
  for delete
  to authenticated
  using (public.is_admin());

-- faq_items policies
create policy "faq_items_select_public"
  on public.faq_items
  for select
  to anon, authenticated
  using (true);

create policy "faq_items_insert_admin"
  on public.faq_items
  for insert
  to authenticated
  with check (public.is_admin());

create policy "faq_items_update_admin"
  on public.faq_items
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "faq_items_delete_admin"
  on public.faq_items
  for delete
  to authenticated
  using (public.is_admin());

-- feedbacks policies (admin only; public submissions use server-side service role)
create policy "feedbacks_select_admin"
  on public.feedbacks
  for select
  to authenticated
  using (public.is_admin());

create policy "feedbacks_insert_admin"
  on public.feedbacks
  for insert
  to authenticated
  with check (public.is_admin());

create policy "feedbacks_update_admin"
  on public.feedbacks
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "feedbacks_delete_admin"
  on public.feedbacks
  for delete
  to authenticated
  using (public.is_admin());

-- Storage bucket: media (public read, admin write)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media_select_public" on storage.objects;
create policy "media_select_public"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "media_insert_admin" on storage.objects;
create policy "media_insert_admin"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media_update_admin" on storage.objects;
create policy "media_update_admin"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media_delete_admin" on storage.objects;
create policy "media_delete_admin"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media' and public.is_admin());
