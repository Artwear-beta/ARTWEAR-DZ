# ARTWEAR DZ V95 — Global Store Font

## Added
- Admin → Paramètres → Police du magasin — 100%
- Upload of a `.ttf` font (max 10 MB) to Supabase Storage.
- Font URL + filename saved under `appearance.storeFont` in `store_settings`.
- Global font injection on all public storefront pages through `@font-face`.
- All visible text elements inherit the uploaded font via a global CSS rule.
- Admin preview and delete/reset controls.

## Usage
1. Open Admin Panel.
2. Go to Paramètres.
3. Open `Police du magasin — 100%`.
4. Choose your `.ttf` file.
5. Click `Enregistrer la police`.
6. Refresh the storefront if an already-open page does not update immediately.
