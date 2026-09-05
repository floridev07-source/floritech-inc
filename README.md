# Floritech Inc.

Slogan officiel : **Promote the Best of Technology Innovation**.

Site de lancement Next.js / React / TypeScript, avec un noyau neuronal procédural Three.js. Direction issue de « Sites design premium » : univers connecté, noir et blanc, bleu d’activation discret, cinq mondes explorables et lancement le 7 juillet 2030.

La composition immersive suit la référence fournie : titre à gauche et cerveau monumental à droite, neurones lumineux, parallaxe du pointeur, puis une scène épinglée au défilement qui transforme une étincelle en données, flux, cubes et cerveau. `app/transformation.tsx` contrôle cette progression et `app/immersive.css` définit la mise en scène. Le réseau utilise une répartition spatiale des voisins et des particules rendues par shader. Les cinq univers, le logo sans emoji et le contact hello@floritech-inc.com sont conservés. Aucun projet de démonstration n’est présenté comme une réalisation réelle.

## Développement

`npm install` puis `npm run dev`. `npm run build` produit le site statique dans `out/`. `npm run typecheck` vérifie TypeScript.

## Contenu

Les textes et les cinq univers sont dans `app/experience.tsx`, la direction visuelle dans `app/globals.css`, la scène dans `app/neural-core.tsx`. Le compteur cible le 7 juillet 2030 à minuit, UTC+1 (Bénin), et reste à zéro après cette date. Les univers expriment des ambitions, pas des produits déjà lancés.

Le logo vectoriel dans `app/brand.tsx` reprend la direction retenue : lettres minuscules arrondies, cerveau à la place du « o », suffixe « -inc » dans le même dessin et sans emoji. Ses lettres sont tracées en SVG pour rester identiques sans dépendre d’une police distante. Le symbole est repris dans la constellation et le favicon. Aucun lien social ou projet fictif. Contact : hello@floritech-inc.com.

## Accessibilité et performance

Navigation clavier des onglets (haut/bas, début/fin), liens d’ancrage, bouton pause, préférence de réduction des animations, suspension du rendu hors écran et dans les onglets masqués. Three.js est chargé côté client. Densité et résolution adaptées aux mobiles. Une composition orbitale CSS reste présente si WebGL n’est pas disponible. Les polices Google ont des alternatives système.

## Validation

Compilation et vérification TypeScript à exécuter après installation. Pas de test visuel navigateur réalisé sans demande explicite. Aucun formulaire serveur : le contact ouvre le client de messagerie du visiteur.

## Partenaires, Summit et contact
Les 13 partenaires sont affichés en monochrome : huit logos officiels et cinq noms en attendant les fichiers fournis par le propriétaire. Premier Summit au Sofitel Bénin du mercredi 7 au samedi 10 juillet 2032. Invitations bientôt disponibles. Destinations suivantes : Togo, Côte d’Ivoire, Sénégal, RDC (Kinshasa), Éthiopie, Afrique du Sud et Égypte, sans dates annoncées. Drapeaux locaux fournis par https://flagcdn.com (Flagpedia / Wikimedia Commons). Le lancement du site reste le 7 juillet 2030.
Le formulaire vérifie les champs et envoie les messages avec l’API transactionnelle Brevo via `app/api/contact/route.ts`. La clé reste exclusivement côté serveur dans `BREVO_API_KEY`. Tant que Brevo n’est pas configuré, le formulaire conserve une solution de secours qui ouvre la messagerie du visiteur. Le destinataire par défaut est hello@floritech-inc.com.

Le premier Summit est annoncé au **Sofitel Cotonou Marina Hotel & Spa**, du mercredi 7 au samedi 10 juillet 2032. Le cerveau de la page d’accueil utilise un recul de caméra spécifique afin que sa tige reste dans le cadre sur les grands écrans.

### Logos des partenaires
Logos officiels intégrés : Wave (wave.com/img/nav-logo.png), Spotify (newsroom.spotify.com/media-kit/logo-and-brand-assets), Eranove (eranove.com), MStudio (mstudio.vc), Flutterwave (flutterwave.com/mw/press-kit) et Chariow (chariow.com/fr/about). Fichiers locaux dans public/partners ; variantes blanches officielles lorsqu’elles sont disponibles et affichage monochrome par CSS. Les autres partenaires gardent leur nom en attendant les fichiers fournis.

Logos Itoju, LBASSUR et ACAB récupérés respectivement sur https://itoju.lbassur.bj/images/logo.png, https://lbassur.bj/images/logo.jpg et https://acab.bj/logo-white.png. Affichage monochrome, proportions conservées.

Les partenaires défilent sur deux rangées de grands logos, en sens opposés. Le mouvement se met en pause au survol et respecte la préférence système de réduction des animations.
