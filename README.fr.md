# Portfolio glime32

Le code de https://glime32.github.io/portfolio/ : mes plugins Minecraft, mes tarifs et un formulaire de devis, en français et en anglais. Site statique fait avec Astro. [English version](README.md)

<p align="center"><img src="docs/page.png" width="100%" alt="Page d'accueil du portfolio"></p>

- Projets : `src/content/projects/{en,fr}/<nom>.md`
- Tarifs : `src/data/services.json`
- Textes de l'interface : `src/i18n/ui.ts`

```sh
npm install
npm run dev
```

La langue suit celle du navigateur, avec un bouton pour changer. Un push sur `main` met le site en ligne par GitHub Pages.
