# ARTWEAR DZ V91.1 — Correction des 3 barres du site

Cette version part directement de V91_Product_Services_Admin.

Correction principale :
- `Barre supérieure` utilise maintenant les bons IDs Admin (`siteBarTop...`).
- Les couleurs et transparences Light/Dark de la barre supérieure sont correctement enregistrées dans `appearance.siteBars.topbar`.
- Header et Footer conservent leur fonctionnement.
- Les pourcentages de transparence se mettent à jour immédiatement dans le panneau.
- Aucun changement n'est apporté au système des 3 avantages produit, aux guides de tailles, au footer public ou aux autres fonctions de V91.

Le bug venait du mapping automatique : il cherchait `siteBartopbar...` alors que les champs HTML sont `siteBarTop...`.
