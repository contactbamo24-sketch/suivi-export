# SDO Export – Identification QR des big bags PET

Application web de test pour **SARL SDO Export** : création des big bags avec QR code,
fiches d'analyse PET, préparation des conteneurs et page client consultable par scan.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html`, `app.js`, `styles.css` | L'application (une seule page) |
| `qrcode.js` | Génération des QR codes (licence MIT © Kazuhiko Arase) |
| `sw.js`, `manifest.json`, `icon*` | Installation sur tablette/téléphone et usage hors ligne |
| `autonome/SDO-Export-appli-test.html` | Version en un seul fichier : double-cliquer pour l'ouvrir |
| `docs/captures/` | Captures d'écran des écrans de l'appli |

## Essayer

- **En ligne :** https://contactbamo24-sketch.github.io/suivi-export/
- **Le plus simple :** ouvrir `autonome/SDO-Export-appli-test.html` dans Chrome, Edge ou Safari.
- **Version complète :** servir le dossier avec n'importe quel petit serveur web
  (par exemple `python3 -m http.server`) puis ouvrir `http://localhost:8000`.

Les données sont enregistrées dans le navigateur de l'appareil (aucun serveur).
Langues : français, anglais, arabe, espagnol, turc.
