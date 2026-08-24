-- ARTWEAR DZ migration: editable branding/categories + unlimited delivery offices per wilaya
alter table public.store_settings
  add column if not exists appearance jsonb not null default '{"logoUrl":"","heroUrl":"","categories":{}}'::jsonb;

update public.store_settings
set appearance = jsonb_build_object('logoUrl', coalesce(appearance->>'logoUrl',''), 'heroUrl', coalesce(appearance->>'heroUrl',''), 'categories', coalesce(appearance->'categories','{}'::jsonb))
where id = 1;

-- The existing delivery JSON remains backward compatible.
-- Each wilaya can use any number of offices: offices:[{id,name,address,phone,price,active}, ...].
-- Storage bucket accepts branding SVGs in addition to JPG/PNG/WebP.
update storage.buckets
set allowed_mime_types = array['image/jpeg','image/png','image/webp','image/svg+xml']
where id='product-images';

-- Delivery JSON: each wilaya may contain municipalities:["Commune 1","Commune 2", ...]. No fixed limit.
