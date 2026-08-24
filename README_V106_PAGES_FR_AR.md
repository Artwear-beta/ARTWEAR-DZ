# V106 — Pages du magasin FR / العربية

Basé sur V105.

## Panel Admin
Dans `Pages du magasin`, deux boutons permettent de choisir la langue à modifier : Français ou العربية. Les contenus sont enregistrés séparément dans `appearance.pagesI18n.fr` et `appearance.pagesI18n.ar`.

Les pages gérées sont : À propos, Contact, Conditions générales, Comment commander ?

## Compatibilité
Le contenu historique `appearance.pages` reste utilisé comme fallback et est maintenu pour la version française.

## Site public
Les quatre pages sélectionnent automatiquement le contenu correspondant à `localStorage.artwear-language` (fr/ar), avec fallback vers l'ancien contenu si la traduction n'existe pas.
