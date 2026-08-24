# ARTWEAR DZ V83 — Fix upload image catégorie

Correction du bug `cardFieldMap is not defined` lors de l’ajout/modification d’une image de catégorie depuis le Panel Admin.

## Correction
- `cardFieldMap` est maintenant défini dans la portée globale du script admin.
- `saveAppearance()` peut donc enregistrer les réglages des cartes et l’image de catégorie sans erreur.
- Le système des 6 catégories affichées sur l’accueil est conservé.
- Aucun changement de design ou de structure des catégories.
