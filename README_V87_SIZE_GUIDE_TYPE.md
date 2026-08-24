# v87 — Guide des tailles par type

## Sélection depuis le Panel Admin
Lors de l'ajout ou de la modification d'un produit, le champ **TYPE DE GUIDE** propose :
- **TRICOT** → affiche uniquement le tableau TRICOT.
- **PANTALON** → affiche uniquement le tableau PANTALON.
- **LES DEUX** → affiche les deux tableaux.

Le type est enregistré dans `products.size_guide_type` avec le guide sélectionné dans `products.size_guide_id`.

## Affichage produit
La page produit n'affiche jamais un emplacement vide pour l'autre type :
- TRICOT : 1 tableau.
- PANTALON : 1 tableau.
- LES DEUX : 2 tableaux (uniquement ceux qui contiennent des lignes).

La migration `supabase/add-size-guide-type-to-products.sql` ajoute la colonne `size_guide_type` si elle n'existe pas.
