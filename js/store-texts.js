(function(){
  const IS_ADMIN=location.pathname.includes('/admin/');
  const DEFAULTS={
  "topbar.payment": "💳 Paiement à la livraison",
  "topbar.delivery": "🚚 Livraison dans les 58 wilayas",
  "nav.home": "ACCUEIL",
  "nav.shop": "BOUTIQUE",
  "nav.about": "À PROPOS",
  "nav.contact": "CONTACT",
  "home.eyebrow": "ANIME · SPORT · GAMING · CULTURE",
  "home.description": "Des designs uniques pour les passionnés d’anime, de sport, de gaming et de culture.",
  "home.cta": "DÉCOUVRIR LA BOUTIQUE →",
  "home.bestSellers": "MEILLEURES VENTES",
  "home.viewAll": "Voir tout →",
  "footer.shop": "BOUTIQUE",
  "footer.allProducts": "Tous les produits",
  "footer.anime": "Anime",
  "footer.sport": "Sport",
  "footer.info": "INFORMATIONS",
  "footer.about": "À propos",
  "footer.terms": "Conditions générales",
  "footer.help": "AIDE",
  "footer.how": "Comment commander ?",
  "footer.contact": "Nous contacter",
  "footer.copyright": "© 2026 ARTWEAR DZ. Tous droits réservés.",
  "product.size": "TAILLE",
  "product.quantity": "QUANTITÉ",
  "product.buy": "ACHETER MAINTENANT",
  "product.cart": "VOIR LE PANIER",
  "product.description": "DESCRIPTION",
  "product.sizeGuide": "GUIDE DES TAILLES",
  "product.tricot": "TRICOT",
  "product.pantalon": "PANTALON",
  "cart.title": "PANIER",
  "cart.empty": "Votre panier est vide.",
  "cart.checkout": "PASSER LA COMMANDE",
  "checkout.title": "INFORMATIONS DE LIVRAISON",
  "checkout.payment": "PAIEMENT",
  "checkout.confirm": "CONFIRMER LA COMMANDE",
  "checkout.summary": "VOTRE COMMANDE",
  "contact.title": "CONTACTEZ-NOUS",
  "contact.submit": "ENVOYER LE MESSAGE",
  "about.title": "À PROPOS D’ARTWEAR DZ",
  "about.cta": "DÉCOUVRIR LA BOUTIQUE →",
  "terms.title": "CONDITIONS GÉNÉRALES",
  "how.title": "COMMENT COMMANDER ?",
  "text.8334b1532d": "ARTWEAR DZ",
  "text.cc1d975dcd": "CE QUI NOUS ANIME",
  "text.0547e457b2": "Des t-shirts uniques pour les passionnés.",
  "text.89baf83709": "MISSION",
  "text.46aa84248a": "NOS VALEURS",
  "text.16920b06c4": "NOTRE HISTOIRE",
  "text.212751219c": "Notre histoire",
  "text.c2f0c28b28": "Notre mission",
  "text.64ed8dd185": "STORY",
  "text.5113d95e52": "Changer de thème",
  "text.787b54924a": "Recherche",
  "text.d64b5f3f8c": "Boutique — ARTWEAR DZ",
  "text.5d2d9f1513": "NOS PRODUITS",
  "text.f2af3c640b": "Nouveautés",
  "text.ebb817fdf5": "Popularité",
  "text.e54fe21f7a": "Prix croissant",
  "text.92e888fd47": "Prix décroissant",
  "text.6007a8fd7b": "2 Livraison",
  "text.6b6d35df73": "3 Confirmation",
  "text.ac51a43d50": "Adresse complète",
  "text.3fa0fc723b": "Bureau / point de livraison",
  "text.b030d590c2": "Choisir",
  "text.6ee90aae88": "Choisir la commune",
  "text.2fd39376cc": "Choisir le bureau",
  "text.acad73dea6": "Choisissez le mode de livraison puis remplissez vos informations.",
  "text.7bc3f5ef0e": "Commune",
  "text.f1f6361324": "Finaliser la commande — ARTWEAR DZ",
  "text.5755a8fab7": "Livraison",
  "text.b471d4b1ae": "Livraison au bureau",
  "text.31da98dff4": "Livraison à domicile",
  "text.6e656f3e09": "MODE DE LIVRAISON",
  "text.cfad8e0252": "Nom et prénom",
  "text.255b7bf1ab": "Numéro de téléphone",
  "text.b217201dd4": "Paiement à la livraison",
  "text.10bf54ceb5": "Point / bureau de livraison",
  "text.306e7e8b4b": "Sous-total",
  "text.b25928c699": "Total",
  "text.117e9b8f4b": "Votre adresse complète",
  "text.86e432b6e7": "Vous payez à la réception de votre colis.",
  "text.0bbf8014e6": "Wilaya",
  "text.7d8d98c447": "✓ 1 Panier",
  "text.ce6fb3020f": "05 / 06 / 07 XX XX XX XX",
  "text.117c9ad565": "Cité, rue, numéro...",
  "text.e6d3882af5": "Ex: Mohamed Ali",
  "text.b391f1d41f": "1. Choisissez votre produit et votre taille. 2. Ajoutez le produit au panier. 3. Vérifiez votre commande. 4. Renseignez vos informations de livraison. 5. Validez la commande et attendez notre confirmation.",
  "text.74a5ab78e0": "Découvrez les étapes simples pour passer votre commande.",
  "text.b4d1872bbc": "GUIDE",
  "text.86ac88e5e9": "RETOUR À LA BOUTIQUE →",
  "text.ab0be5f2d3": "Retrouvez ici les conditions générales de la boutique.",
  "text.55610a2a36": "Écrivez ici les conditions générales de votre boutique. Vous pouvez modifier entièrement ce contenu depuis le Panel Admin.",
  "text.522e146679": "Adresse",
  "text.84add5b295": "Email",
  "text.eaf95b382d": "Envoyez-nous un message",
  "text.f2ad3870d7": "Horaires",
  "text.cfc6df9231": "MESSAGE",
  "text.68f4145fee": "Message",
  "text.29163afc39": "NOUS SOMMES À VOTRE ÉCOUTE",
  "text.7ff20370c8": "Nom",
  "text.e9aaba5afc": "Parlons de votre projet",
  "text.d3b023eabc": "Téléphone",
  "text.cf893e2a7f": "Votre nom",
  "text.7a5aa4224b": "votre@email.com",
  "text.4a6cc2c106": "Écrivez votre message...",
  "text.7ac40a6a25": "AIMES",
  "text.b7a51af0e7": "BEST SELLERS",
  "text.90024527fe": "CHOISIS TA PASSION",
  "text.2dd28757e9": "Confort garanti",
  "text.ae26c4bc2c": "EXPLORE",
  "text.12df2ef559": "Haute qualité",
  "text.7d207513d3": "IMPRESSION DTF",
  "text.365007a046": "LIVRAISON 58 WILAYAS",
  "text.c8b5ee20a0": "Nous sommes là pour vous",
  "text.a811a42357": "PORTE CE",
  "text.6521f3bc07": "QUE TU",
  "text.8718b42611": "SERVICE CLIENT 7/7",
  "text.959cb1a35b": "TISSUS PREMIUM",
  "text.9fb3d5f3d8": "Panier — ARTWEAR DZ",
  "text.22b48091f7": "RÉCAPITULATIF DE LA COMMANDE",
  "text.05236d3a83": "Boutique",
  "text.ff673dc28e": "Produit",
  "text.d5ab10359c": "Produit — ARTWEAR DZ",
  "text.c9e3448421": "58 wilayas",
  "text.b6799d9a25": "Ajouter au panier",
  "text.0f13c039d2": "Ajouter un produit",
  "text.59d0f33c0f": "Ajoutez un produit depuis la boutique.",
  "text.c65c01e659": "COMMANDE CONFIRMÉE",
  "text.11e6abacde": "DTF Premium",
  "text.19344dd6cc": "ENVOI DE LA COMMANDE...",
  "text.c6ae9f90b6": "Erreur :",
  "text.82da67b211": "Facebook",
  "text.5721bbef40": "Instagram",
  "text.8e73bbacbd": "Merci ! Votre message a été préparé.",
  "text.d7e673040a": "Nous vous contacterons au",
  "text.0564e9bab5": "Paiement",
  "text.669bb72c0e": "Panier vide",
  "text.2b2b112051": "Qualité",
  "text.86f1dc190a": "RETOUR À LA BOUTIQUE",
  "text.12cacec645": "RETOUR À L’ACCUEIL",
  "text.fc49f156a2": "TikTok",
  "text.181677cf28": "VOIR LA BOUTIQUE",
  "text.8a754f1f42": "Voir",
  "text.828148ebbd": "Votre numéro de commande est",
  "text.cfe3419d35": "Votre panier est vide",
  "text.768c01372a": "ajouté au panier",
  "text.b8c05f665d": "À la livraison",
  "text.7f5b71a4b2": "✓ AJOUTÉ AU PANIER",
  "dynamic.addToCartAria": "Ajouter {product} au panier",
  "dynamic.viewProductAria": "Voir {product}",
  "dynamic.toastAdded": "✓ {product} ajouté au panier",
  "dynamic.addAnother": "Ajouter un autre produit après {product}",
  "dynamic.orderNumber": "Votre numéro de commande est {orderId}",
  "dynamic.orderDelivery": "Livraison : {delivery} — {price}",
  "dynamic.contactPhone": "Nous vous contacterons au {phone}",
  "dynamic.sizeQuantity": "Taille {size} × {quantity}"
};
  const META={
  "topbar.payment": {
    "label": "💳 Paiement à la livraison",
    "category": "TOPBAR"
  },
  "topbar.delivery": {
    "label": "🚚 Livraison dans les 58 wilayas",
    "category": "TOPBAR"
  },
  "nav.home": {
    "label": "ACCUEIL",
    "category": "NAV"
  },
  "nav.shop": {
    "label": "BOUTIQUE",
    "category": "NAV"
  },
  "nav.about": {
    "label": "À PROPOS",
    "category": "NAV"
  },
  "nav.contact": {
    "label": "CONTACT",
    "category": "NAV"
  },
  "home.eyebrow": {
    "label": "ANIME · SPORT · GAMING · CULTURE",
    "category": "HOME"
  },
  "home.description": {
    "label": "Des designs uniques pour les passionnés d’anime, de sport, de gaming et de culture.",
    "category": "HOME"
  },
  "home.cta": {
    "label": "DÉCOUVRIR LA BOUTIQUE →",
    "category": "HOME"
  },
  "home.bestSellers": {
    "label": "MEILLEURES VENTES",
    "category": "HOME"
  },
  "home.viewAll": {
    "label": "Voir tout →",
    "category": "HOME"
  },
  "footer.shop": {
    "label": "BOUTIQUE",
    "category": "FOOTER"
  },
  "footer.allProducts": {
    "label": "Tous les produits",
    "category": "FOOTER"
  },
  "footer.anime": {
    "label": "Anime",
    "category": "FOOTER"
  },
  "footer.sport": {
    "label": "Sport",
    "category": "FOOTER"
  },
  "footer.info": {
    "label": "INFORMATIONS",
    "category": "FOOTER"
  },
  "footer.about": {
    "label": "À propos",
    "category": "FOOTER"
  },
  "footer.terms": {
    "label": "Conditions générales",
    "category": "FOOTER"
  },
  "footer.help": {
    "label": "AIDE",
    "category": "FOOTER"
  },
  "footer.how": {
    "label": "Comment commander ?",
    "category": "FOOTER"
  },
  "footer.contact": {
    "label": "Nous contacter",
    "category": "FOOTER"
  },
  "footer.copyright": {
    "label": "© 2026 ARTWEAR DZ. Tous droits réservés.",
    "category": "FOOTER"
  },
  "product.size": {
    "label": "TAILLE",
    "category": "PRODUCT"
  },
  "product.quantity": {
    "label": "QUANTITÉ",
    "category": "PRODUCT"
  },
  "product.buy": {
    "label": "ACHETER MAINTENANT",
    "category": "PRODUCT"
  },
  "product.cart": {
    "label": "VOIR LE PANIER",
    "category": "PRODUCT"
  },
  "product.description": {
    "label": "DESCRIPTION",
    "category": "PRODUCT"
  },
  "product.sizeGuide": {
    "label": "GUIDE DES TAILLES",
    "category": "PRODUCT"
  },
  "product.tricot": {
    "label": "TRICOT",
    "category": "PRODUCT"
  },
  "product.pantalon": {
    "label": "PANTALON",
    "category": "PRODUCT"
  },
  "cart.title": {
    "label": "PANIER",
    "category": "CART"
  },
  "cart.empty": {
    "label": "Votre panier est vide.",
    "category": "CART"
  },
  "cart.checkout": {
    "label": "PASSER LA COMMANDE",
    "category": "CART"
  },
  "checkout.title": {
    "label": "INFORMATIONS DE LIVRAISON",
    "category": "CHECKOUT"
  },
  "checkout.payment": {
    "label": "PAIEMENT",
    "category": "CHECKOUT"
  },
  "checkout.confirm": {
    "label": "CONFIRMER LA COMMANDE",
    "category": "CHECKOUT"
  },
  "checkout.summary": {
    "label": "VOTRE COMMANDE",
    "category": "CHECKOUT"
  },
  "contact.title": {
    "label": "CONTACTEZ-NOUS",
    "category": "CONTACT"
  },
  "contact.submit": {
    "label": "ENVOYER LE MESSAGE",
    "category": "CONTACT"
  },
  "about.title": {
    "label": "À PROPOS D’ARTWEAR DZ",
    "category": "ABOUT"
  },
  "about.cta": {
    "label": "DÉCOUVRIR LA BOUTIQUE →",
    "category": "ABOUT"
  },
  "terms.title": {
    "label": "CONDITIONS GÉNÉRALES",
    "category": "TERMS"
  },
  "how.title": {
    "label": "COMMENT COMMANDER ?",
    "category": "HOW"
  },
  "text.8334b1532d": {
    "label": "ARTWEAR DZ",
    "category": "ABOUT / BOUTIQUE / COMMANDE / COMMANDE @ALT / COMMENT-COMMANDER / CONDITIONS / CONTACT / INDEX / PANIER / PANIER @ALT / PRODUIT"
  },
  "text.cc1d975dcd": {
    "label": "CE QUI NOUS ANIME",
    "category": "ABOUT / RUNTIME"
  },
  "text.0547e457b2": {
    "label": "Des t-shirts uniques pour les passionnés.",
    "category": "ABOUT / BOUTIQUE / COMMANDE / COMMENT-COMMANDER / CONDITIONS / CONTACT / INDEX / PANIER / PRODUIT / RUNTIME"
  },
  "text.89baf83709": {
    "label": "MISSION",
    "category": "ABOUT / RUNTIME"
  },
  "text.46aa84248a": {
    "label": "NOS VALEURS",
    "category": "ABOUT / RUNTIME"
  },
  "text.16920b06c4": {
    "label": "NOTRE HISTOIRE",
    "category": "ABOUT / RUNTIME"
  },
  "text.212751219c": {
    "label": "Notre histoire",
    "category": "ABOUT / RUNTIME"
  },
  "text.c2f0c28b28": {
    "label": "Notre mission",
    "category": "ABOUT / RUNTIME"
  },
  "text.64ed8dd185": {
    "label": "STORY",
    "category": "ABOUT / RUNTIME"
  },
  "text.5113d95e52": {
    "label": "Changer de thème",
    "category": "ABOUT @ARIA-LABEL / BOUTIQUE @ARIA-LABEL / COMMANDE @ARIA-LABEL / COMMENT-COMMANDER @ARIA-LABEL / CONDITIONS @ARIA-LABEL / CONTACT @ARIA-LABEL / INDEX @ARIA-LABEL / PANIER @ARIA-LABEL / PRODUIT @ARIA-LABEL / RUNTIME"
  },
  "text.787b54924a": {
    "label": "Recherche",
    "category": "ABOUT @ARIA-LABEL / BOUTIQUE @ARIA-LABEL / COMMENT-COMMANDER @ARIA-LABEL / CONDITIONS @ARIA-LABEL / CONTACT @ARIA-LABEL / INDEX @ARIA-LABEL / RUNTIME"
  },
  "text.d64b5f3f8c": {
    "label": "Boutique — ARTWEAR DZ",
    "category": "BOUTIQUE / RUNTIME"
  },
  "text.5d2d9f1513": {
    "label": "NOS PRODUITS",
    "category": "BOUTIQUE / RUNTIME"
  },
  "text.f2af3c640b": {
    "label": "Nouveautés",
    "category": "BOUTIQUE / RUNTIME"
  },
  "text.ebb817fdf5": {
    "label": "Popularité",
    "category": "BOUTIQUE / RUNTIME"
  },
  "text.e54fe21f7a": {
    "label": "Prix croissant",
    "category": "BOUTIQUE / RUNTIME"
  },
  "text.92e888fd47": {
    "label": "Prix décroissant",
    "category": "BOUTIQUE / RUNTIME"
  },
  "text.6007a8fd7b": {
    "label": "2 Livraison",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.6b6d35df73": {
    "label": "3 Confirmation",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.ac51a43d50": {
    "label": "Adresse complète",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.3fa0fc723b": {
    "label": "Bureau / point de livraison",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.b030d590c2": {
    "label": "Choisir",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.6ee90aae88": {
    "label": "Choisir la commune",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.2fd39376cc": {
    "label": "Choisir le bureau",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.acad73dea6": {
    "label": "Choisissez le mode de livraison puis remplissez vos informations.",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.7bc3f5ef0e": {
    "label": "Commune",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.f1f6361324": {
    "label": "Finaliser la commande — ARTWEAR DZ",
    "category": "COMMANDE / RUNTIME"
  },
  "text.5755a8fab7": {
    "label": "Livraison",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.b471d4b1ae": {
    "label": "Livraison au bureau",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.31da98dff4": {
    "label": "Livraison à domicile",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.6e656f3e09": {
    "label": "MODE DE LIVRAISON",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.cfad8e0252": {
    "label": "Nom et prénom",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.255b7bf1ab": {
    "label": "Numéro de téléphone",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.b217201dd4": {
    "label": "Paiement à la livraison",
    "category": "COMMANDE / INDEX / PANIER / RUNTIME"
  },
  "text.10bf54ceb5": {
    "label": "Point / bureau de livraison",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.306e7e8b4b": {
    "label": "Sous-total",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.b25928c699": {
    "label": "Total",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.117e9b8f4b": {
    "label": "Votre adresse complète",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.86e432b6e7": {
    "label": "Vous payez à la réception de votre colis.",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.0bbf8014e6": {
    "label": "Wilaya",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.7d8d98c447": {
    "label": "✓ 1 Panier",
    "category": "COMMANDE / PANIER / RUNTIME"
  },
  "text.ce6fb3020f": {
    "label": "05 / 06 / 07 XX XX XX XX",
    "category": "COMMANDE @PLACEHOLDER / PANIER @PLACEHOLDER / RUNTIME"
  },
  "text.117c9ad565": {
    "label": "Cité, rue, numéro...",
    "category": "COMMANDE @PLACEHOLDER / PANIER @PLACEHOLDER / RUNTIME"
  },
  "text.e6d3882af5": {
    "label": "Ex: Mohamed Ali",
    "category": "COMMANDE @PLACEHOLDER / PANIER @PLACEHOLDER / RUNTIME"
  },
  "text.b391f1d41f": {
    "label": "1. Choisissez votre produit et votre taille. 2. Ajoutez le produit au panier. 3. Vérifiez votre commande. 4. Renseignez vos informations de livraison. 5. Validez la commande et attendez notre confirmation.",
    "category": "COMMENT-COMMANDER / RUNTIME"
  },
  "text.74a5ab78e0": {
    "label": "Découvrez les étapes simples pour passer votre commande.",
    "category": "COMMENT-COMMANDER / RUNTIME"
  },
  "text.b4d1872bbc": {
    "label": "GUIDE",
    "category": "COMMENT-COMMANDER / RUNTIME"
  },
  "text.86ac88e5e9": {
    "label": "RETOUR À LA BOUTIQUE →",
    "category": "CONDITIONS / RUNTIME"
  },
  "text.ab0be5f2d3": {
    "label": "Retrouvez ici les conditions générales de la boutique.",
    "category": "CONDITIONS / RUNTIME"
  },
  "text.55610a2a36": {
    "label": "Écrivez ici les conditions générales de votre boutique. Vous pouvez modifier entièrement ce contenu depuis le Panel Admin.",
    "category": "CONDITIONS / RUNTIME"
  },
  "text.522e146679": {
    "label": "Adresse",
    "category": "CONTACT / RUNTIME"
  },
  "text.84add5b295": {
    "label": "Email",
    "category": "CONTACT / RUNTIME"
  },
  "text.eaf95b382d": {
    "label": "Envoyez-nous un message",
    "category": "CONTACT / RUNTIME"
  },
  "text.f2ad3870d7": {
    "label": "Horaires",
    "category": "CONTACT / RUNTIME"
  },
  "text.cfc6df9231": {
    "label": "MESSAGE",
    "category": "CONTACT / RUNTIME"
  },
  "text.68f4145fee": {
    "label": "Message",
    "category": "CONTACT / RUNTIME"
  },
  "text.29163afc39": {
    "label": "NOUS SOMMES À VOTRE ÉCOUTE",
    "category": "CONTACT / RUNTIME"
  },
  "text.7ff20370c8": {
    "label": "Nom",
    "category": "CONTACT / RUNTIME"
  },
  "text.e9aaba5afc": {
    "label": "Parlons de votre projet",
    "category": "CONTACT / RUNTIME"
  },
  "text.d3b023eabc": {
    "label": "Téléphone",
    "category": "CONTACT / RUNTIME"
  },
  "text.cf893e2a7f": {
    "label": "Votre nom",
    "category": "CONTACT @PLACEHOLDER"
  },
  "text.7a5aa4224b": {
    "label": "votre@email.com",
    "category": "CONTACT @PLACEHOLDER"
  },
  "text.4a6cc2c106": {
    "label": "Écrivez votre message...",
    "category": "CONTACT @PLACEHOLDER"
  },
  "text.7ac40a6a25": {
    "label": "AIMES",
    "category": "INDEX / RUNTIME"
  },
  "text.b7a51af0e7": {
    "label": "BEST SELLERS",
    "category": "INDEX / RUNTIME"
  },
  "text.90024527fe": {
    "label": "CHOISIS TA PASSION",
    "category": "INDEX / RUNTIME"
  },
  "text.2dd28757e9": {
    "label": "Confort garanti",
    "category": "INDEX / RUNTIME"
  },
  "text.ae26c4bc2c": {
    "label": "EXPLORE",
    "category": "INDEX / RUNTIME"
  },
  "text.12df2ef559": {
    "label": "Haute qualité",
    "category": "INDEX / RUNTIME"
  },
  "text.7d207513d3": {
    "label": "IMPRESSION DTF",
    "category": "INDEX / RUNTIME"
  },
  "text.365007a046": {
    "label": "LIVRAISON 58 WILAYAS",
    "category": "INDEX / RUNTIME"
  },
  "text.c8b5ee20a0": {
    "label": "Nous sommes là pour vous",
    "category": "INDEX / RUNTIME"
  },
  "text.a811a42357": {
    "label": "PORTE CE",
    "category": "INDEX / RUNTIME"
  },
  "text.6521f3bc07": {
    "label": "QUE TU",
    "category": "INDEX / RUNTIME"
  },
  "text.8718b42611": {
    "label": "SERVICE CLIENT 7/7",
    "category": "INDEX / RUNTIME"
  },
  "text.959cb1a35b": {
    "label": "TISSUS PREMIUM",
    "category": "INDEX / RUNTIME"
  },
  "text.9fb3d5f3d8": {
    "label": "Panier — ARTWEAR DZ",
    "category": "PANIER / RUNTIME"
  },
  "text.22b48091f7": {
    "label": "RÉCAPITULATIF DE LA COMMANDE",
    "category": "PANIER / RUNTIME"
  },
  "text.05236d3a83": {
    "label": "Boutique",
    "category": "PRODUIT / RUNTIME"
  },
  "text.ff673dc28e": {
    "label": "Produit",
    "category": "PRODUIT / RUNTIME"
  },
  "text.d5ab10359c": {
    "label": "Produit — ARTWEAR DZ",
    "category": "PRODUIT / RUNTIME"
  },
  "text.c9e3448421": {
    "label": "58 wilayas",
    "category": "RUNTIME"
  },
  "text.b6799d9a25": {
    "label": "Ajouter au panier",
    "category": "RUNTIME"
  },
  "text.0f13c039d2": {
    "label": "Ajouter un produit",
    "category": "RUNTIME"
  },
  "text.59d0f33c0f": {
    "label": "Ajoutez un produit depuis la boutique.",
    "category": "RUNTIME"
  },
  "text.c65c01e659": {
    "label": "COMMANDE CONFIRMÉE",
    "category": "RUNTIME"
  },
  "text.11e6abacde": {
    "label": "DTF Premium",
    "category": "RUNTIME"
  },
  "text.19344dd6cc": {
    "label": "ENVOI DE LA COMMANDE...",
    "category": "RUNTIME"
  },
  "text.c6ae9f90b6": {
    "label": "Erreur :",
    "category": "RUNTIME"
  },
  "text.82da67b211": {
    "label": "Facebook",
    "category": "RUNTIME"
  },
  "text.5721bbef40": {
    "label": "Instagram",
    "category": "RUNTIME"
  },
  "text.8e73bbacbd": {
    "label": "Merci ! Votre message a été préparé.",
    "category": "RUNTIME"
  },
  "text.d7e673040a": {
    "label": "Nous vous contacterons au",
    "category": "RUNTIME"
  },
  "text.0564e9bab5": {
    "label": "Paiement",
    "category": "RUNTIME"
  },
  "text.669bb72c0e": {
    "label": "Panier vide",
    "category": "RUNTIME"
  },
  "text.2b2b112051": {
    "label": "Qualité",
    "category": "RUNTIME"
  },
  "text.86f1dc190a": {
    "label": "RETOUR À LA BOUTIQUE",
    "category": "RUNTIME"
  },
  "text.12cacec645": {
    "label": "RETOUR À L’ACCUEIL",
    "category": "RUNTIME"
  },
  "text.fc49f156a2": {
    "label": "TikTok",
    "category": "RUNTIME"
  },
  "text.181677cf28": {
    "label": "VOIR LA BOUTIQUE",
    "category": "RUNTIME"
  },
  "text.8a754f1f42": {
    "label": "Voir",
    "category": "RUNTIME"
  },
  "text.828148ebbd": {
    "label": "Votre numéro de commande est",
    "category": "RUNTIME"
  },
  "text.cfe3419d35": {
    "label": "Votre panier est vide",
    "category": "RUNTIME"
  },
  "text.768c01372a": {
    "label": "ajouté au panier",
    "category": "RUNTIME"
  },
  "text.b8c05f665d": {
    "label": "À la livraison",
    "category": "RUNTIME"
  },
  "text.7f5b71a4b2": {
    "label": "✓ AJOUTÉ AU PANIER",
    "category": "RUNTIME"
  },
  "dynamic.addToCartAria": {
    "label": "Ajouter {product} au panier",
    "category": "DYNAMIQUE"
  },
  "dynamic.viewProductAria": {
    "label": "Voir {product}",
    "category": "DYNAMIQUE"
  },
  "dynamic.toastAdded": {
    "label": "✓ {product} ajouté au panier",
    "category": "DYNAMIQUE"
  },
  "dynamic.addAnother": {
    "label": "Ajouter un autre produit après {product}",
    "category": "DYNAMIQUE"
  },
  "dynamic.orderNumber": {
    "label": "Votre numéro de commande est {orderId}",
    "category": "DYNAMIQUE"
  },
  "dynamic.orderDelivery": {
    "label": "Livraison : {delivery} — {price}",
    "category": "DYNAMIQUE"
  },
  "dynamic.contactPhone": {
    "label": "Nous vous contacterons au {phone}",
    "category": "DYNAMIQUE"
  },
  "dynamic.sizeQuantity": {
    "label": "Taille {size} × {quantity}",
    "category": "DYNAMIQUE"
  }
};

  const AR_DEFAULTS={
    "topbar.payment":"💳 الدفع عند الاستلام","topbar.delivery":"🚚 التوصيل إلى 58 ولاية","nav.home":"الرئيسية","nav.shop":"المتجر","nav.about":"من نحن","nav.contact":"اتصل بنا",
    "home.eyebrow":"أنمي · رياضة · ألعاب · ثقافة","home.description":"تصاميم فريدة لعشاق الأنمي والرياضة والألعاب والثقافة.","home.cta":"اكتشف المتجر →","home.bestSellers":"الأكثر مبيعًا","home.viewAll":"عرض الكل →",
    "footer.shop":"المتجر","footer.allProducts":"جميع المنتجات","footer.info":"معلومات","footer.about":"من نحن","footer.terms":"الشروط والأحكام","footer.help":"المساعدة","footer.how":"كيف تطلب؟","footer.contact":"اتصل بنا","footer.copyright":"© 2026 ARTWEAR DZ. جميع الحقوق محفوظة.",
    "product.size":"المقاس","product.quantity":"الكمية","product.buy":"اشتر الآن","product.cart":"عرض السلة","product.description":"الوصف","product.sizeGuide":"دليل المقاسات","product.tricot":"تريكو","product.pantalon":"سروال",
    "cart.title":"السلة","cart.empty":"سلتك فارغة.","cart.checkout":"إتمام الطلب","checkout.title":"معلومات التوصيل","checkout.payment":"الدفع","checkout.confirm":"تأكيد الطلب","checkout.summary":"طلبك",
    "contact.title":"اتصل بنا","contact.submit":"إرسال الرسالة","about.title":"عن ARTWEAR DZ","about.cta":"اكتشف المتجر →","terms.title":"الشروط والأحكام","how.title":"كيف تطلب؟",
    "text.cc1d975dcd":"ما الذي يحفزنا","text.0547e457b2":"تيشيرتات فريدة لعشاق التصاميم.","text.89baf83709":"رسالتنا","text.46aa84248a":"قيمنا","text.16920b06c4":"قصتنا",
    "text.5d2d9f1513":"منتجاتنا","text.f2af3c640b":"الأحدث","text.ebb817fdf5":"الأكثر شعبية","text.e54fe21f7a":"السعر تصاعديًا","text.92e888fd47":"السعر تنازليًا",
    "text.ac51a43d50":"العنوان الكامل","text.3fa0fc723b":"مكتب / نقطة التوصيل","text.b030d590c2":"اختر","text.6ee90aae88":"اختر البلدية","text.2fd39376cc":"اختر المكتب","text.acad73dea6":"اختر طريقة التوصيل ثم املأ معلوماتك.","text.7bc3f5ef0e":"البلدية",
    "text.5755a8fab7":"التوصيل","text.b471d4b1ae":"التوصيل إلى المكتب","text.31da98dff4":"التوصيل إلى المنزل","text.6e656f3e09":"طريقة التوصيل","text.cfad8e0252":"الاسم واللقب","text.255b7bf1ab":"رقم الهاتف","text.b217201dd4":"الدفع عند الاستلام","text.10bf54ceb5":"نقطة / مكتب التوصيل","text.306e7e8b4b":"المجموع الفرعي","text.b25928c699":"الإجمالي","text.0bbf8014e6":"الولاية",
    "text.7d8d98c447":"✓ 1 السلة","text.c65c01e659":"تم تأكيد الطلب","text.11e6abacde":"طباعة DTF بجودة عالية","text.c6ae9f90b6":"خطأ:","text.82da67b211":"فيسبوك","text.5721bbef40":"إنستغرام","text.fc49f156a2":"تيك توك","text.b6799d9a25":"أضف إلى السلة","text.0f13c039d2":"أضف منتجًا","text.59d0f33c0f":"أضف منتجًا من المتجر.","text.0564e9bab5":"الدفع","text.669bb72c0e":"السلة فارغة","text.2b2b112051":"الجودة","text.86f1dc190a":"العودة إلى المتجر","text.12cacec645":"العودة إلى الرئيسية","text.181677cf28":"عرض المتجر","text.8a754f1f42":"عرض","text.cfe3419d35":"سلتك فارغة","text.b8c05f665d":"عند الاستلام","text.7f5b71a4b2":"✓ تمت الإضافة إلى السلة",
    "text.90024527fe":"اختر شغفك","text.ae26c4bc2c":"استكشف","text.12df2ef559":"جودة عالية","text.7d207513d3":"طباعة DTF","text.365007a046":"التوصيل إلى 58 ولاية","text.c8b5ee20a0":"نحن هنا لخدمتكم","text.a811a42357":"ارتدِ ما تحب","text.6521f3bc07":"الذي تحب","text.8718b42611":"خدمة العملاء 7/7","text.959cb1a35b":"أقمشة فاخرة"
  };
  const LANG_KEY='artwear-language';
  function getLang(){return localStorage.getItem(LANG_KEY)==='ar'?'ar':'fr';}
  function arMap(st){return {...AR_DEFAULTS,...(st?.appearance?.storeTextsAr||{})};}
  function applyDirection(lang){document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.lang=lang==='ar'?'ar':'fr';document.documentElement.dataset.language=lang;}
  function addLanguageSwitch(){if(document.querySelector('.aw-language-switch'))return;const nav=document.querySelector('.nav-actions')||document.querySelector('.navbar');if(!nav)return;const b=document.createElement('button');b.type='button';b.className='aw-language-switch';b.setAttribute('aria-label','Changer de langue');b.textContent=getLang()==='ar'?'FR':'AR';b.onclick=()=>{const n=getLang()==='ar'?'fr':'ar';localStorage.setItem(LANG_KEY,n);location.reload();};nav.appendChild(b);}
  function escText(s){return String(s??'');}
  function replaceExact(root,map){
    const keys=Object.keys(DEFAULTS).filter(k=>!k.startsWith('dynamic.'));
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
      if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
      const p=n.parentElement;if(!p||['SCRIPT','STYLE','TEXTAREA','INPUT'].includes(p.tagName))return NodeFilter.FILTER_REJECT;
      if(p.closest && p.closest('.admin-page'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(n=>{const raw=n.nodeValue,trim=raw.trim();for(const k of keys){const d=DEFAULTS[k],v=map[k];if(v==null||String(v)===String(d)||trim!==String(d))continue;n.nodeValue=raw.replace(String(d),escText(v));break;}});
  }
  function replaceAttrs(root,map){
    const attrs=['placeholder','title','aria-label','alt','value'];
    root.querySelectorAll('input,textarea,button,option,img,[aria-label],[title]').forEach(el=>{attrs.forEach(a=>{const cur=el.getAttribute(a);if(!cur)return;for(const k of Object.keys(DEFAULTS)){if(k.startsWith('dynamic.'))continue;const d=DEFAULTS[k],v=map[k];if(v!=null&&String(v)!==String(d)&&cur===String(d)){el.setAttribute(a,String(v));break;}}});});
  }
  function applyDocumentTitle(map){const cur=document.title;for(const k of Object.keys(DEFAULTS)){if(k.startsWith('dynamic.'))continue;const d=DEFAULTS[k],v=map[k];if(v!=null&&String(v)!==String(d)&&cur===String(d)){document.title=String(v);break;}}}
  function applyDynamic(map){
    document.querySelectorAll('[aria-label]').forEach(el=>{let v=el.getAttribute('aria-label')||'';let m=v.match(/^Voir (.+)$/);if(m&&map['dynamic.viewProductAria']&&map['dynamic.viewProductAria']!==DEFAULTS['dynamic.viewProductAria'])el.setAttribute('aria-label',map['dynamic.viewProductAria'].replace('{product}',m[1]));m=v.match(/^Ajouter (.+) au panier$/);if(m&&map['dynamic.addToCartAria']&&map['dynamic.addToCartAria']!==DEFAULTS['dynamic.addToCartAria'])el.setAttribute('aria-label',map['dynamic.addToCartAria'].replace('{product}',m[1]));});
    const rules=[
      ['dynamic.toastAdded',/^✓ (.+) ajouté au panier$/],['dynamic.addAnother',/^Ajouter un autre produit après (.*)$/],
      ['dynamic.orderNumber',/^Votre numéro de commande est (.+)$/],['dynamic.orderDelivery',/^Livraison : (.+) — (.+)$/],
      ['dynamic.contactPhone',/^Nous vous contacterons au (.+)$/],['dynamic.sizeQuantity',/^Taille (.+) × (.+)$/]
    ];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(n=>{const t=n.nodeValue.trim();for(const [key,re] of rules){const v=map[key],d=DEFAULTS[key];if(!v||v===d)continue;const m=t.match(re);if(!m)continue;let out=String(v).replace('{product}',m[1]||'').replace('{orderId}',m[1]||'').replace('{delivery}',m[1]||'').replace('{price}',m[2]||'').replace('{phone}',m[1]||'').replace('{size}',m[1]||'').replace('{quantity}',m[2]||'');n.nodeValue=n.nodeValue.replace(t,out);break;}});
  }
  const CACHE_KEY='artwear-store-texts-cache-v2';
  function cachedMapFor(lang){
    try{
      const c=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');
      const m=c?.[lang];
      return m && typeof m==='object' ? m : null;
    }catch(e){return null;}
  }
  function cacheMap(lang,map){
    try{
      const c=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');
      c[lang]=map;
      localStorage.setItem(CACHE_KEY,JSON.stringify(c));
    }catch(e){}
  }
  // Apply the last known language/texts synchronously so a page never flashes French
  // while an Arabic/custom top bar is being fetched from Supabase.
  (function bootLanguageImmediately(){
    const lang=getLang();
    applyDirection(lang);
    const cached=cachedMapFor(lang);
    if(cached){
      window.__ARTWEAR_STORE_TEXT_MAP=cached;
      if(document.body) {
        replaceExact(document.body,cached); replaceAttrs(document.body,cached);
        applyDocumentTitle(cached); applyDynamic(cached);
      } else {
        document.addEventListener('DOMContentLoaded',()=>{
          const m=window.__ARTWEAR_STORE_TEXT_MAP||cached;
          replaceExact(document.body,m); replaceAttrs(document.body,m);
          applyDocumentTitle(m); applyDynamic(m);
        },{once:true});
      }
      document.documentElement.dataset.storeTextsBooted='1'; document.documentElement.removeAttribute('data-artwear-i18n-pending');
    }
  })();
  async function load(){
    const lang=getLang();
    applyDirection(lang);
    addLanguageSwitch();
    const cached=cachedMapFor(lang);
    if(cached && document.body && document.documentElement.dataset.storeTextsBooted!=='1'){
      window.__ARTWEAR_STORE_TEXT_MAP=cached;
      replaceExact(document.body,cached);replaceAttrs(document.body,cached);applyDocumentTitle(cached);applyDynamic(cached);
    }
    try{
      const st=await window.ArtwearStore?.getStoreSettings?.();
      const map=lang==='ar'?{...DEFAULTS,...arMap(st)}:{...DEFAULTS,...(st?.appearance?.storeTexts||{})};
      window.__ARTWEAR_STORE_TEXT_MAP=map;
      cacheMap(lang,map);
      if(document.body){replaceExact(document.body,map);replaceAttrs(document.body,map);applyDocumentTitle(map);applyDynamic(map);}
      document.documentElement.dataset.storeTextsApplied='1'; document.documentElement.removeAttribute('data-artwear-i18n-pending');
    }catch(e){console.warn('Store texts unavailable',e)}
  }
  function observe(){if(window.__artwearTextObserver)return;window.__artwearTextObserver=new MutationObserver(()=>{const map=window.__ARTWEAR_STORE_TEXT_MAP;if(!map)return;replaceExact(document.body,map);replaceAttrs(document.body,map);applyDocumentTitle(map);applyDynamic(map);});window.__artwearTextObserver.observe(document.body,{childList:true,subtree:true,characterData:true});}
  window.ArtwearStoreTexts={DEFAULTS,META,AR_DEFAULTS,getLang,apply:load};
  if(!IS_ADMIN){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{load();observe();},{once:true});else{load();observe();}}
})();
