# ARTWEAR DZ V95.3 — Global Font TTF Fix

The font upload now uses the same Supabase Storage bucket configured by the site (`product-images`) and explicitly sends `Content-Type: font/ttf`.

Important: run `supabase/add-global-font-storage.sql` once in Supabase SQL Editor. This updates `product-images`, not `store-assets`.
