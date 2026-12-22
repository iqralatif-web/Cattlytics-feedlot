# Cattlytics Design System in React

The page that browses the Cattlytics Figma library. Figma is the source of truth: component names, variants and previews come from the "Cattlytics – Design System" page and are not edited here.

```
npm install
npm run dev      # local preview
npm test         # checks the library data and the variant, search and prompt logic
npm run build    # writes dist/index.html and dist/library.json
```

- `public/library.json` holds every component's name, variants, properties and exported SVG previews, one component per line.
- `src/browser` is the page: sidebar, lists and component pages.
- The published page is the two files in `dist`. Scripts and styles are placed inside `index.html` by `vite.config.js`.
