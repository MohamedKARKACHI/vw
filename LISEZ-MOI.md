# Le Quai 57 · page de réservation de visite

Une page faite pour recevoir le trafic des publicités : elle présente la résidence, prend les demandes de visite et compte les visiteurs.

## Ce que contient le dossier

| Fichier | Rôle |
|---|---|
| `index.html` | La page publique (français et anglais). |
| `img/rooftop.webp`, `img/rooftop.jpg` | La nouvelle image du rooftop. |
| `video/rooftop-loop.mp4` | Vidéo du rooftop en boucle, derrière le titre (2 Mo, sans son). |
| `video/teaser.mp4`, `video/poster.jpg` | Le teaser (version web, 720p, 12 Mo), chargé seulement quand le visiteur appuie sur lecture. |
| `js/visite.js` | Le code de la page et ses réglages (bloc `CONFIG` en haut du fichier). |
| `js/three.min.js` | La bibliothèque 3D (Three.js r128, licence MIT), utilisée par la maquette. |
| `dashboard.html`, `js/dashboard.js` | Le tableau de bord : visiteurs, leads, demandes de visite. |
| `google-sheet/Code.gs` | Le script à coller dans le Google Sheet. Ne se met pas en ligne. |

Les autres images (façades, intérieurs, logos, brochure) sont lues directement sur `www.lequai57-altarys.com`.

## La maquette 3D

La section « Choisissez votre appartement en 3D » reprend la maquette du site : elle charge `js/three.min.js` (dans ce dossier), puis `OrbitControls.js`, `maquette3d.js`, `building.json` et `contours.json` depuis `www.lequai57-altarys.com`, et les disponibilités depuis le back-end. Les couleurs et les prix suivent donc l'admin du site.

Le visiteur choisit un étage puis un appartement : surface, terrasse, gamme, statut et prix s'affichent. « Visiter cet appartement » pré-remplit le formulaire, et le numéro arrive dans la colonne « Type » du Sheet (par exemple `2 chambres · N° 23`).

**Recherche.** Au-dessus de la maquette, le visiteur filtre par chambres, budget maximum et terrasse : seuls les appartements disponibles qui correspondent restent en couleur, et une liste triée par prix s'affiche sous la maquette (un clic ouvre l'appartement). La fiche montre aussi le prix en euros (≈, taux `EUR_RATE` dans `CONFIG`, à mettre à jour) et indique qu'un apport est possible, sans montant : le conseiller le donne (`DEPOSIT: 0` pour retirer cette ligne).

**Favoris et comparaison.** Le visiteur ajoute des appartements en favoris (cœur sur la fiche) : un bouton « Comparer » apparaît en bas de l'écran et ouvre un tableau côte à côte. « Visiter ces appartements » remplit le formulaire avec leurs numéros (`N° 12, 25` dans le Sheet). Les favoris restent dans son navigateur.

**Lien direct vers un appartement.** `https://reserver.lequai57-altarys.com/?apt=21` ouvre la maquette sur l'appartement 21. Le bouton « Partager » de la fiche envoie ce lien (WhatsApp, Messages…) : pratique pour les conseillers, ou pour une publicité sur un appartement précis.

**Brochure contre un numéro.** « Télécharger la brochure » ouvre d'abord une petite fenêtre (nom + téléphone) : le contact arrive dans le Sheet avec le type `Brochure`, puis le PDF s'ouvre. Si le visiteur a déjà laissé son numéro, la brochure s'ouvre directement.

Elle se charge seulement quand le visiteur arrive près de la section (environ 0,9 Mo). Si le site principal change ses fichiers de maquette, cette section suit automatiquement.

## Adresse publique

Le site sera en ligne sur **https://reserver.lequai57-altarys.com** (Vercel, branche `main` du dépôt GitHub `MohamedKARKACHI/vw`). Les liens « Partager » utilisent toujours cette adresse, même quand la page est ouverte en local.

## L'ouvrir sur votre ordinateur

Double-cliquez sur `lancer-mac.command` (Mac) ou `lancer-windows.bat` (Windows) : la page s'ouvre sur `http://localhost:8057`. Il faut Python 3 (déjà installé sur Mac). Pour arrêter, fermez la fenêtre du terminal.

Sur un serveur local du bureau, copiez le dossier et servez-le avec n'importe quel serveur web (Apache, Nginx, IIS ou la même commande `python3 -m http.server`).

La maquette 3D et les images viennent d'internet : l'ordinateur doit être connecté.

**Disponibilités en local.** Le back-end (`herokuapp.com/api/lots`) n'accepte que les pages de `www.lequai57-altarys.com`. Sur `localhost` ou un serveur du bureau, la page utilise donc la copie `data/lots.json` (statuts et prix du 10/12/2026) et l'écrit sous la maquette. Pour des disponibilités en direct, il faut demander au développeur d'ajouter l'adresse de la page (par exemple `http://localhost:8057`) aux origines autorisées du back-end (CORS). Sinon, mettez `data/lots.json` à jour avant chaque présentation.

**Pour les publicités**, la page doit être accessible depuis internet : une adresse `localhost` ou celle d'un serveur du bureau ne s'ouvre pas sur le téléphone des clients.

## Mise en route, en 3 étapes

### 1. Créer le Google Sheet (5 minutes)

1. Créez un Google Sheet vide, par exemple « Le Quai 57 · Leads ».
2. Menu **Extensions → Apps Script**. Effacez le contenu et collez tout `google-sheet/Code.gs`.
3. En haut du script, changez `TOKEN` (le code du tableau de bord). Mettez votre e-mail dans `NOTIFY_EMAIL` pour être prévenu à chaque lead.
4. Choisissez la fonction `setup` et cliquez sur **Exécuter**. Acceptez les autorisations. Les onglets « Leads », « Visiteurs » et « Actions » apparaissent.
5. **Déployer → Nouveau déploiement → Application Web**. Exécuter en tant que : **Moi**. Accès : **Tout le monde**. Copiez l'URL qui finit par `/exec`.

Après chaque modification du script : **Déployer → Gérer les déploiements → Modifier → Nouvelle version**.

### 2. Brancher le site

Collez l'URL `/exec` à deux endroits :

- `js/visite.js`, en haut, dans `CONFIG` : `SHEET_URL: 'https://script.google.com/macros/s/…/exec'`
- `js/dashboard.js`, en haut : `var SHEET_URL = 'https://script.google.com/macros/s/…/exec';`

Tant que `SHEET_URL` est vide, la page fonctionne mais rien n'est enregistré : le visiteur est seulement renvoyé vers WhatsApp.

### 3. Mettre en ligne

Envoyez `index.html`, `dashboard.html` et les dossiers `img/`, `js/` et `video/` sur le site, par exemple dans un dossier `visite/` :

`https://www.lequai57-altarys.com/visite/`

Les disponibilités et les prix « à partir de » viennent du back-end du site (`/api/lots`). Si la page est hébergée sur une autre adresse et que le back-end la refuse, ces deux informations ne s'affichent pas et le reste fonctionne.

Le tableau de bord peut rester sur votre ordinateur : ouvrez `dashboard.html` dans le navigateur, sans le mettre en ligne.

## Le lien à mettre dans les publicités

Ajoutez ces paramètres pour savoir quelle annonce amène chaque lead :

```
https://www.lequai57-altarys.com/visite/?utm_source=instagram&utm_medium=paid&utm_campaign=quai57_fr_be&utm_content=reel_rooftop
```

- `utm_campaign` : un nom par campagne ou par marché (`quai57_fr_be`, `quai57_maroc`).
- `utm_content` : un nom par annonce (`reel_rooftop`, `post_rooftop`).
- Ajoutez `&lang=en` pour ouvrir la page en anglais.

Ces noms apparaissent dans les colonnes « Source », « Campagne » et « Annonce » du Sheet et dans le tableau de bord.

## Réglages dans `js/visite.js` (bloc `CONFIG`)

| Réglage | Effet |
|---|---|
| `SHEET_URL` | Adresse du script Google. |
| `WHATSAPP` | Numéro WhatsApp, sans `+` ni espaces. Actuellement `33767910062`. |
| `SHOW_PRICES` | `false` pour masquer les prix « à partir de ». |
| `API` | Adresse du back-end des disponibilités. Vide = pas de disponibilités affichées. |
| `PIXEL_ID` | Identifiant du Pixel Meta. S'il est rempli, un bandeau demande l'accord du visiteur, puis le Pixel envoie `PageView`, `Lead` (étape 1 du formulaire), `Schedule` (demande de visite) et `Contact` (clic WhatsApp). |

Le numéro affiché en haut de page et dans le texte « Confidentialité » se change dans le HTML (cherchez `+33 7 67 91 00 62`).

## Si la page est mise sur le même site Vercel que lequai57-altarys.com

Le site principal envoie une règle de sécurité (en-tête `Content-Security-Policy`) qui bloque tout ce qui ne vient pas du site lui-même. Sur `/visite/`, elle bloquerait : l'envoi des leads vers Google Sheet, les polices Google, la carte Google Maps et le Pixel Meta. Le développeur doit ajouter, pour `/visite/` seulement, une règle de ce type dans `vercel.json` :

```
script-src 'self' https://connect.facebook.net;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: blob: https://www.facebook.com;
connect-src 'self' https://le-quai-57-2233b99eb69d.herokuapp.com https://script.google.com https://script.googleusercontent.com https://www.facebook.com;
frame-src https://www.google.com;
```

Après la mise en ligne, remplir le formulaire une fois et vérifier que la ligne arrive dans le Sheet.

## Ce qui est compté

- **Visiteurs** : chaque ouverture de la page, avec la source, la campagne, l'appareil et un pays estimé d'après le fuseau horaire.
- **Leads** : dès l'étape 1 du formulaire (nom et téléphone). Le pays vient de l'indicatif choisi.
- **Demandes de visite** : quand l'étape 2 est validée (type d'appartement, projet, visite sur place ou en visio, date).
- **Actions** : favori, comparaison, partage, lien_appartement, brochure (formulaire / ouverte), recherche (`2ch_1300000_terrasse_9`), appartement choisi dans la liste, maquette 3D ouverte, appartement consulté (`n23`), « Visiter cet appartement », clics WhatsApp, clics « Réserver ma visite », brochure, points du rooftop, images agrandies, itinéraire.

Le statut d'un lead (Nouveau, Contacté, Visite planifiée, Visite faite, Réservé, Sans suite) se change dans la colonne « Statut » de l'onglet « Leads ».

## À vérifier avant de lancer les publicités

- Remplir le formulaire une fois depuis un téléphone et vérifier que la ligne arrive dans le Sheet.
- Relire le texte « Confidentialité » (bas de page) et le faire valider : il engage Altarys Group.
- Vérifier les informations reprises du site actuel, en particulier « Piscine de 16 m » dans la liste du rooftop.
- Faire valider la section « Avantages » (5 % d'apport, frais de notaire et électroménager offerts, 3 plans, post-handover, choix de cuisines et de carrelage) : elle reprend le teaser et engage Altarys Group.
- La page promet une visite en visio sur WhatsApp : s'assurer que l'équipe commerciale la propose.
