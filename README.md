# ARTWEAR DZ — Supabase Edition v11

Cette version utilise Supabase pour les produits, commandes, authentification et Storage.

## Apparence du magasin
Depuis **Admin → Apparence**, vous pouvez gérer séparément :
- Logo du mode clair (jour)
- Logo du mode sombre (nuit)
- Image Hero du mode clair
- Image Hero du mode sombre
- Images des catégories

Le site sélectionne automatiquement le bon logo et la bonne image Hero selon le thème Light/Dark.

Les fichiers sont stockés dans le bucket Supabase Storage configuré dans `js/supabase-config.js` (par défaut `product-images`). Les données d'apparence sont enregistrées dans `store_settings.appearance` en JSONB, donc aucun nouveau champ SQL n'est nécessaire pour les clés Light/Dark.

## Migration Supabase
La version précédente reste compatible. Le script `supabase/schema.sql` conserve la colonne `appearance` et les politiques existantes.


Hero updated: the main image now fills the entire hero card, with the headline/content layered above the image. Light/Dark hero URLs remain controlled by store appearance settings.


## Produit — Description et Bio
- La Description est affichée uniquement dans la section DESCRIPTION de la fiche produit.
- Chaque produit possède un champ **Bio** éditable depuis le panneau Admin.
- Le Bio est affiché sous le prix, ligne par ligne.
- Exécutez `supabase/schema.sql` (ou seulement les deux commandes de migration Bio) dans Supabase SQL Editor si votre table `products` existe déjà.

## v18 — Icônes éditables
Les icônes DTF, tissus, livraison, service client et panier sont maintenant modifiables depuis Admin → Apparence du magasin → Icônes du magasin. Elles sont stockées dans `store_settings.appearance.icons`.
