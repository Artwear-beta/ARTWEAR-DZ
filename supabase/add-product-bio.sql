-- ARTWEAR DZ — Add editable product Bio
-- Run this once in Supabase SQL Editor. It does not delete or recreate products.

alter table public.products
  add column if not exists bio text not null default '100% coton premium\nImpression DTF haute qualité\nCoupe confortable\nDisponible en S, M, L, XL';

update public.products
set bio = '100% coton premium\nImpression DTF haute qualité\nCoupe confortable\nDisponible en S, M, L, XL'
where bio is null or trim(bio) = '';
