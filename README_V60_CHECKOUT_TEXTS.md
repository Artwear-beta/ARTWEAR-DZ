# ARTWEAR DZ v60 — Checkout Texts + Payment Controls

- Added editable checkout texts in Panel → Apparence → Textes de la page de paiement.
- Editable labels/placeholders include delivery title, name, phone, Wilaya, Commune, office, address, payment, confirmation button and order summary.
- Payment icon remains controlled by Icônes du magasin with separate Light/Dark Emoji or PNG.
- Delivery home/office icons remain separate Light/Dark Emoji or PNG.
- Settings are stored inside `store_settings.appearance.checkoutTexts`; no database schema change is required.
- Existing settings remain compatible through defaults when the new object is missing.
