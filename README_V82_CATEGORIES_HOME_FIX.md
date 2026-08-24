# V82 — Correction des 6 catégories sur l’accueil

Le panneau Admin gérait bien `appearance.categoryList` et les images des catégories, mais `index.html` ne contenait plus l’élément `.collection-grid` que `js/appearance.js` cherche pour afficher les catégories.

V82 restaure la section « CHOISIS TA PASSION » avec `.collection-grid`. Les 6 catégories sélectionnées dans **Panel Admin → Catégories → Afficher sur l’accueil** sont maintenant rendues automatiquement, avec leurs images enregistrées dans Apparence.

Aucun changement n’est fait sur la gestion des catégories dans le Panel Admin.
