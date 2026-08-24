# ARTWEAR DZ v48 — Product Image MIME Fix

Correctif de la gestion des images produits dans le Panel Admin.

- Corrige l'erreur JavaScript `mime is not defined` lors de l'ajout d'un produit.
- Le type MIME est maintenant récupéré depuis `file.type` avant l'upload Supabase Storage.
- Les formats JPG/JPEG, PNG et WEBP restent acceptés.
- La limite de taille reste 5 MB par image.
- Le reste de la version v47 (Dashboard, visiteurs, commandes, catégories, apparence, icônes, etc.) est conservé.
