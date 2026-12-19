# ENSIT Tech Clubs (React + Vite)

## 1. Avant de lancer le projet

1. Copie ton dossier **img/** dans `public/img/` (logos, illustration, photos).
2. Copie tes polices dans `public/fonts/` :
   - `Inter.ttf` (renomme `Inter-VariableFont_opsz,wght.ttf` en `Inter.ttf`, sans virgule)
   - `CormorantGaramond-VariableFont_wght.ttf`
3. Ouvre `src/config.js` et colle l'URL de ton Apps Script (celle qui se termine par `/exec`).

## 2. Lancer en local

```bash
npm install
npm run dev
```

## 3. Modifier le contenu des clubs

Tout est dans `src/data/clubs.js` : nom, logo et description de chaque club.
Pour ajouter une photo à un club, décommente la ligne `photo` et mets l'image dans `public/img/`.

## 4. Mettre en ligne sur GitHub Pages

1. Envoie tout le projet sur GitHub (branche `main`).
2. Dans le dépôt : Settings → Pages → Source : **GitHub Actions**.
3. À chaque `git push`, le site est compilé et publié automatiquement
   (fichier `.github/workflows/deploy.yml`).

## Structure

- `src/components/` : Header, Hero, Clubs, ClubCard, Sign, About, Footer, Reveal (apparition au scroll)
- `src/pages/` : Home (accueil) et Inscription (formulaire)
- `src/data/clubs.js` : contenu des clubs
- `src/styles.css` : styles (même charte que l'ancien site)
