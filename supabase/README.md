# ARTWEAR DZ — Supabase

Supabase is now the only backend.

- Auth: admin email/password
- Database: products, orders, delivery settings
- Storage: `product-images`

Run `schema.sql` once in Supabase SQL Editor.

Create the admin in Authentication → Users and set User Metadata:
`{"role":"admin"}`

Never put a secret/service_role key in frontend code.
