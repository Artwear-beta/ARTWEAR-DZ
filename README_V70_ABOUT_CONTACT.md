# v70 — Pages À PROPOS + CONTACT

Ajout de deux pages publiques professionnelles : `about.html` et `contact.html`.
Le contenu est stocké dans `store_settings.appearance.pages` et peut être modifié depuis `admin/index.html` → **Pages**.

Aucune nouvelle colonne Supabase n’est nécessaire : `appearance` est déjà JSONB.

Le formulaire Contact prépare un email `mailto:` vers l’adresse configurée dans le Panel. Il ne prétend pas envoyer un message via serveur.
