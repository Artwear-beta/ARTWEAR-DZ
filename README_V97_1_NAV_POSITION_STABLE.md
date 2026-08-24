# ARTWEAR DZ V97.1 — Navigation Position Stable

Fix: ACCUEIL / BOUTIQUE / À PROPOS / CONTACT no longer jump between pages.
The saved navPositionX is read from localStorage before first paint, then confirmed from Supabase by appearance.js.
A preload style is removed after the canonical appearance value is applied.
