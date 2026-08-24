# ARTWEAR DZ v37 — Intégrations

## Google Sheets
Dans Admin → Paramètres, collez l'URL de votre Google Apps Script Web App (`/exec`). Le fichier `apps-script/Code.gs` reçoit automatiquement les commandes après leur enregistrement dans Supabase.

## Meta Pixel
Dans Admin → Paramètres, renseignez uniquement le Meta Pixel ID. Le site initialise automatiquement le Pixel et envoie PageView, ViewContent, AddToCart, InitiateCheckout et Purchase.

Aucun token secret Meta ou Google n'est stocké dans le navigateur.
