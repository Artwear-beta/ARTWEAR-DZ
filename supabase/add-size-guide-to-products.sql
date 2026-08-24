-- ARTWEAR DZ v86: attach a managed size guide to each product
alter table public.products add column if not exists size_guide_id text;
create index if not exists products_size_guide_id_idx on public.products(size_guide_id);
