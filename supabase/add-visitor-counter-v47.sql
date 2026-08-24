-- ARTWEAR DZ v47 — unique visitor counter for GitHub-hosted storefronts
create table if not exists public.site_visitors (
  id uuid primary key default gen_random_uuid(),
  visitor_id text not null,
  visit_date date not null,
  page_path text,
  created_at timestamptz not null default now(),
  unique(visitor_id, visit_date)
);

alter table public.site_visitors enable row level security;

drop policy if exists "Public can record visits" on public.site_visitors;
create policy "Public can record visits" on public.site_visitors
for insert to anon, authenticated
with check (true);

drop policy if exists "Admins can read visitor stats" on public.site_visitors;
create policy "Admins can read visitor stats" on public.site_visitors
for select to authenticated
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin' or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists site_visitors_visit_date_idx on public.site_visitors(visit_date);
