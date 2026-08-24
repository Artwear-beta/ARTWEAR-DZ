# ARTWEAR DZ V95.2 — Global TTF Upload Fix

- The store font uploader is separate from image uploads.
- Only `.ttf` files are accepted by the font control.
- The Supabase Storage upload always sends `Content-Type: font/ttf`, even when the browser reports `application/octet-stream`.
- Added `supabase/add-global-font-storage.sql` to allow `font/ttf` in the `store-assets` bucket and raise the bucket limit to 10 MB.

## Important
Run `supabase/add-global-font-storage.sql` once in the Supabase SQL Editor if your `store-assets` bucket was created with image-only MIME restrictions. Then upload the TTF from Admin → Paramètres → Police du magasin — 100%.
