# ARTWEAR DZ v47

- Tableau de bord: Total des commandes.
- Nouvelles commandes aujourd’hui: le compteur se renouvelle automatiquement chaque jour.
- Visiteurs uniques: un navigateur est compté une seule fois par jour grâce à localStorage + Supabase.
- Visiteurs aujourd’hui affiché sous le compteur total.
- Compatible avec un site statique hébergé sur GitHub Pages: les statistiques sont stockées dans Supabase.

## Important
Exécuter `supabase/add-visitor-counter-v47.sql` une seule fois dans Supabase SQL Editor pour créer la table et ses permissions.
