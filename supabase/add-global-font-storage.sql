-- ARTWEAR DZ V95.4: allow TTF uploads in product-images.
update storage.buckets
set file_size_limit = greatest(coalesce(file_size_limit, 0), 10485760),
    allowed_mime_types = array['image/jpeg','image/png','image/webp','image/svg+xml','font/ttf']
where id = 'product-images';
