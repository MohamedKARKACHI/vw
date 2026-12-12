# vw

En ligne : **https://reserver.lequai57-altarys.com** (Vercel)

Site de réservation de visites du **Quai 57** (Marrakech) : page de présentation, maquette 3D avec disponibilités en direct, recherche d'appartement, favoris et comparaison, brochure contre un numéro, formulaire de visite en deux étapes, et suivi des visiteurs et des leads dans Google Sheet.

## Lancer en local

- Mac : double-clic sur `lancer-mac.command`
- Windows : double-clic sur `lancer-windows.bat`
- Ou : `python3 -m http.server 8057` dans ce dossier, puis ouvrir http://localhost:8057

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | La page |
| `js/visite.js` | Le code de la page et ses réglages (bloc `CONFIG`) |
| `js/three.min.js` | Three.js r128 (maquette 3D) |
| `data/lots.json` | Copie des disponibilités, utilisée quand le back-end n'est pas joignable |
| `img/`, `video/` | Images et vidéos du site |
| `dashboard.html`, `js/dashboard.js` | Tableau de bord (demande un code) |
| `google-sheet/Code.gs` | Script Google Apps Script qui range les leads dans le Sheet |

Tout le détail est dans [LISEZ-MOI.md](LISEZ-MOI.md).

> Le code du tableau de bord n'est pas dans ce dépôt (`CODE-A-CHANGER` dans `Code.gs`). Le vrai code reste uniquement dans le script Google.
