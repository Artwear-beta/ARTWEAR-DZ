# ARTWEAR DZ V95.4 — TTF MIME Blob Fix

The TTF upload now re-wraps the selected file bytes in a Blob explicitly typed as `font/ttf` before sending them to Supabase Storage. This avoids browsers that expose `.ttf` as `application/octet-stream`.

The font upload remains separate from image uploads and uses the `product-images` bucket. Ensure that bucket allows `font/ttf`.
