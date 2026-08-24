# ARTWEAR DZ V95.5 — Global Font Replace Fix

- TTF upload uses a real `File` rebuilt with `type: font/ttf`.
- New font is uploaded first with `upsert:true`.
- `store_settings` is updated only after the new upload succeeds.
- If database persistence fails, the new object is rolled back.
- The previous font object is deleted only after the new URL is safely saved.
- Delete-font follows the same safe DB-first order.
- Image uploads remain unchanged.
