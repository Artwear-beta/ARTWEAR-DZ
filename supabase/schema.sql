-- ARTWEAR DZ - Supabase-only database + storage setup
-- Run once in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric not null default 0,
  category text,
  stock integer not null default 0,
  description text default '',
  bio text not null default '100% coton premium\nImpression DTF haute qualité\nCoupe confortable\nDisponible en S, M, L, XL',
  sizes text[] not null default array['S','M','L','XL'],
  images text[] not null default '{}',
  is_new boolean not null default false,
  popular boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  customer jsonb not null default '{}'::jsonb,
  delivery jsonb not null default '{}'::jsonb,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric not null default 0,
  shipping numeric not null default 0,
  total numeric not null default 0,
  payment_method text default 'Paiement à la livraison',
  status text not null default 'Nouveau',
  created_at timestamptz not null default now()
);

create table if not exists public.store_settings (
  id integer primary key,
  delivery jsonb not null default '{}'::jsonb,
  appearance jsonb not null default '{"logoUrl":"","categories":{},"icons":{"dtf":"▣","fabric":"♢","delivery":"▱","support":"◌","cart":"🛒"}}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.store_settings (id, delivery, appearance)
values (1, '{"homePrice": 800, "officePrice": 600, "wilayas": [{"id": "1", "name": "Adrar", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Adrar", "active": true}, {"id": "2", "name": "Chlef", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Chlef", "active": true}, {"id": "3", "name": "Laghouat", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Laghouat", "active": true}, {"id": "4", "name": "Oum El Bouaghi", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Oum El Bouaghi", "active": true}, {"id": "5", "name": "Batna", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Batna", "active": true}, {"id": "6", "name": "Béjaïa", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Béjaïa", "active": true}, {"id": "7", "name": "Biskra", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Biskra", "active": true}, {"id": "8", "name": "Béchar", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Béchar", "active": true}, {"id": "9", "name": "Blida", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Blida", "active": true}, {"id": "10", "name": "Bouira", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Bouira", "active": true}, {"id": "11", "name": "Tamanrasset", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tamanrasset", "active": true}, {"id": "12", "name": "Tébessa", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tébessa", "active": true}, {"id": "13", "name": "Tlemcen", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tlemcen", "active": true}, {"id": "14", "name": "Tiaret", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tiaret", "active": true}, {"id": "15", "name": "Tizi Ouzou", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tizi Ouzou", "active": true}, {"id": "16", "name": "Alger", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Alger", "active": true}, {"id": "17", "name": "Djelfa", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Djelfa", "active": true}, {"id": "18", "name": "Jijel", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Jijel", "active": true}, {"id": "19", "name": "Sétif", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Sétif", "active": true}, {"id": "20", "name": "Saïda", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Saïda", "active": true}, {"id": "21", "name": "Skikda", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Skikda", "active": true}, {"id": "22", "name": "Sidi Bel Abbès", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Sidi Bel Abbès", "active": true}, {"id": "23", "name": "Annaba", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Annaba", "active": true}, {"id": "24", "name": "Guelma", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Guelma", "active": true}, {"id": "25", "name": "Constantine", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Constantine", "active": true}, {"id": "26", "name": "Médéa", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Médéa", "active": true}, {"id": "27", "name": "Mostaganem", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Mostaganem", "active": true}, {"id": "28", "name": "M’Sila", "homePrice": 800, "officePrice": 600, "officeName": "Point relais M’Sila", "active": true}, {"id": "29", "name": "Mascara", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Mascara", "active": true}, {"id": "30", "name": "Ouargla", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Ouargla", "active": true}, {"id": "31", "name": "Oran", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Oran", "active": true}, {"id": "32", "name": "El Bayadh", "homePrice": 800, "officePrice": 600, "officeName": "Point relais El Bayadh", "active": true}, {"id": "33", "name": "Illizi", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Illizi", "active": true}, {"id": "34", "name": "Bordj Bou Arréridj", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Bordj Bou Arréridj", "active": true}, {"id": "35", "name": "Boumerdès", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Boumerdès", "active": true}, {"id": "36", "name": "El Tarf", "homePrice": 800, "officePrice": 600, "officeName": "Point relais El Tarf", "active": true}, {"id": "37", "name": "Tindouf", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tindouf", "active": true}, {"id": "38", "name": "Tissemsilt", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tissemsilt", "active": true}, {"id": "39", "name": "El Oued", "homePrice": 800, "officePrice": 600, "officeName": "Point relais El Oued", "active": true}, {"id": "40", "name": "Khenchela", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Khenchela", "active": true}, {"id": "41", "name": "Souk Ahras", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Souk Ahras", "active": true}, {"id": "42", "name": "Tipaza", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Tipaza", "active": true}, {"id": "43", "name": "Mila", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Mila", "active": true}, {"id": "44", "name": "Aïn Defla", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Aïn Defla", "active": true}, {"id": "45", "name": "Naâma", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Naâma", "active": true}, {"id": "46", "name": "Aïn Témouchent", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Aïn Témouchent", "active": true}, {"id": "47", "name": "Ghardaïa", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Ghardaïa", "active": true}, {"id": "48", "name": "Relizane", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Relizane", "active": true}, {"id": "49", "name": "Timimoun", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Timimoun", "active": true}, {"id": "50", "name": "Bordj Badji Mokhtar", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Bordj Badji Mokhtar", "active": true}, {"id": "51", "name": "Ouled Djellal", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Ouled Djellal", "active": true}, {"id": "52", "name": "Béni Abbès", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Béni Abbès", "active": true}, {"id": "53", "name": "In Salah", "homePrice": 800, "officePrice": 600, "officeName": "Point relais In Salah", "active": true}, {"id": "54", "name": "In Guezzam", "homePrice": 800, "officePrice": 600, "officeName": "Point relais In Guezzam", "active": true}, {"id": "55", "name": "Touggourt", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Touggourt", "active": true}, {"id": "56", "name": "Djanet", "homePrice": 800, "officePrice": 600, "officeName": "Point relais Djanet", "active": true}, {"id": "57", "name": "El M’Ghair", "homePrice": 800, "officePrice": 600, "officeName": "Point relais El M’Ghair", "active": true}, {"id": "58", "name": "El Meniaa", "homePrice": 800, "officePrice": 600, "officeName": "Point relais El Meniaa", "active": true}]}'::jsonb, '{\"logoUrl\":\"\",\"categories\":{}}'::jsonb)
on conflict (id) do update set delivery=excluded.delivery, appearance=coalesce(public.store_settings.appearance, excluded.appearance);

-- Existing projects: add editable product Bio without recreating the products table.
alter table public.products add column if not exists bio text not null default '100% coton premium\nImpression DTF haute qualité\nCoupe confortable\nDisponible en S, M, L, XL';
update public.products set bio = '100% coton premium\nImpression DTF haute qualité\nCoupe confortable\nDisponible en S, M, L, XL' where bio is null or trim(bio) = '';

-- Existing projects: add appearance settings column if the table already existed.
alter table public.store_settings add column if not exists appearance jsonb not null default '{"logoUrl":"","categories":{},"icons":{"dtf":"▣","fabric":"♢","delivery":"▱","support":"◌","cart":"🛒"}}'::jsonb;

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.store_settings enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products
for select to anon, authenticated using (active = true);

drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products
for all to authenticated
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

drop policy if exists "Anyone can create orders" on public.orders;
create policy "Anyone can create orders" on public.orders
for insert to anon, authenticated with check (true);

drop policy if exists "Admins read orders" on public.orders;
create policy "Admins read orders" on public.orders
for select to authenticated using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders" on public.orders
for update to authenticated
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can read delivery settings" on public.store_settings;
create policy "Public can read delivery settings" on public.store_settings
for select to anon, authenticated using (true);

drop policy if exists "Admins manage delivery settings" on public.store_settings;
create policy "Admins manage delivery settings" on public.store_settings
for all to authenticated
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

-- Storage policies for product-images bucket.
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects
for select to anon, authenticated
using (bucket_id = 'product-images');

drop policy if exists "Admins upload product images" on storage.objects;
create policy "Admins upload product images" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'product-images'
  and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins update product images" on storage.objects;
create policy "Admins update product images" on storage.objects
for update to authenticated
using (
  bucket_id = 'product-images'
  and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
)
with check (
  bucket_id = 'product-images'
  and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins delete product images" on storage.objects;
create policy "Admins delete product images" on storage.objects
for delete to authenticated
using (
  bucket_id = 'product-images'
  and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
);

-- Ensure bucket exists and is public (safe to run if it already exists).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp','image/svg+xml'])
on conflict (id) do update set public=true, file_size_limit=5242880, allowed_mime_types=array['image/jpeg','image/png','image/webp'];
