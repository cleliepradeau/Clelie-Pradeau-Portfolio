# Portfolio — Clélie Pradeau

React, Motion, Tailwind CSS v4 et Vite, comme dans API-Wednesday.

## Lancer le site

Ouvre le dossier dans VS Code, puis `npm install` et `npm run dev`.
Utilise une version de Node compatible avec le Vite de ton projet Wednesday (Node 22.12+ ou une version récente compatible).

## Ajouter un projet

1. Duplique un fichier dans `src/components/projects/`, par exemple `Projet1.jsx`.
2. Change le `slug` (unique), le `name`, la `color` et la `description` dans l'objet `project` exporté.
3. Modifie le composant JSX comme tu veux. Il peut contenir des images, du texte, des vidéos, des liens et ses propres animations.
4. Place les médias dans `src/assets/` et importe-les dans le fichier du projet. Pour une vidéo : `import video from "../../assets/video.mp4";` puis `<video src={video} controls />`.

Le nouveau projet apparaît automatiquement à l'accueil et dans les intercalaires. Aucun catalogue JSON, aucun import manuel dans App.jsx. Le fichier package.json reste indispensable à npm, mais ne contient pas les projets.

## Les composants

- `App.jsx` : récupère les projets et choisit la page selon l'URL.
- `Hero.jsx` : les gros dossiers de l'accueil et leur chute.
- `Folders.jsx` : disposition des projets.
- `cards/FolderCard.jsx` : chute, petit rebond, survol et clic d'un dossier.
- `ProjectTabs.jsx` : intercalaires de tous les projets, liens vers leurs pages.
- `ProjectLayout.jsx` : fond du projet et retour aux dossiers.
- `index.css` : palette, polices et styles essentiels. Le reste est en Tailwind.

Canora est chargée avec le lien Adobe fourni et Inter via Google Fonts. Le nom CSS de Canora est `canora-frente`, comme dans la version précédente. Si le projet Adobe sert un nom différent, adapte uniquement `--font-title`.

Les dix projets et leurs visuels sont fictifs. L'accueil reprend les tracés SVG reconstruits à partir du Figma. Il n'y a pas de catégories ni de page de présentation personnelle.

Les URL sont des liens classiques, sans React Router. En développement Vite les sert automatiquement. Pour héberger la version `npm run build`, configure une réécriture des URL `/projets/*` vers `/index.html` sur ton hébergeur (SPA fallback). Un exemple `_redirects` pour Netlify est fourni.

Vérifications : syntaxe et chemins locaux contrôlés ; installation des dépendances et rendu navigateur non vérifiés dans l'environnement de création.
