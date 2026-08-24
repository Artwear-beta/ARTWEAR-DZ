-- ARTWEAR DZ - Storage policies
-- These policies require a Supabase Auth user with user_metadata.role = 'admin'.

drop policy if exists "ARTWEAR public product image uploads" on storage.objects;
drop policy if exists "Public can view product images" on storage.objects;
drop policy if exists "Admins upload product images" on storage.objects;
drop policy if exists "Admins update product images" on storage.objects;
drop policy if exists "Admins delete product images" on storage.objects;

create policy "Public can view product images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'product-images');

create policy "Admins upload product images"
on storage.objects for insert to authenticated
with check (bucket_id = 'product-images' and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

create policy "Admins update product images"
on storage.objects for update to authenticated
using (bucket_id = 'product-images' and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin')
with check (bucket_id = 'product-images' and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');

create policy "Admins delete product images"
on storage.objects for delete to authenticated
using (bucket_id = 'product-images' and (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin');
