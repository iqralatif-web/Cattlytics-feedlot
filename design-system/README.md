# Cattlytics Design System in React

The 111 Cattlytics components and 145 icons as React components, and the page that browses them. Figma is the source of truth: names, variants and looks come from the "Cattlytics – Design System" page. Filter Drawer/Cattle and Chat/AI Chatbot are the exceptions: they were built from a picture and a reference site, because Figma does not have them.

```jsx
import { Button, LineChart, Icons } from './src/components';

<Button icon={Icons.Plus} onClick={add}>Add Cattle</Button>
<LineChart title="Rainfall" value="18 mm" data={[{ label: 'Mon', value: 12 }, { label: 'Tue', value: 21 }]} />
```

```
npm install
npm run dev      # local preview
npm test         # checks the library data and the variant, search and prompt logic
npm run build    # writes index.html, library.json, mobile.json and templates.html to dist
```

- `src/components` has one folder per Figma category, each with its styles. `tokens.css` holds the Figma colours and `motion.css` holds every animation.
- `src/browser` is the page: sidebar, lists and component pages. `demos.jsx` maps each Figma component name to its React component, file and example.
- `public/library.json` holds every component's name, variants and properties, and pictures of the 7 reference panels.
- `public/mobile.json` holds the 62 mobile app components with their variants. They live in `src/components/Mobile`, and `check/mobile-exports.json` has their Figma pictures for the comparison. The Web / Mobile switch in the side panel shows them at `#mobile`. `src/browser/Mobile.jsx` puts them together into four sample screens in a phone frame.
- `check` compares every variant with its Figma export. With `npm run dev` running and Playwright installed globally: `NODE_PATH=$(npm root -g) node check/compare.mjs [name]`. Pictures land in `check/out`.
- The published page is the four files in `dist`. Scripts and styles are placed inside `index.html` by `vite.config.js`.

## Screen templates

`src/templates` has four full screens built only from these components, with sample data in `data.js`: Dashboard, Manage Cattle, Analytics and History. They open from the Templates tab in the side panel. `npm run dev:templates` previews them on their own and `npm run build:templates` writes `templates/dist/index.html`. `templates.css` holds page layout, not component styles.

## Chatbot mascots

`MascotLogo`, `MascotRancher` and `MascotRancherSimple` are three floating buttons that open the chatbot. The logo one comes from the outlines in `Logo.jsx`. The rancher is a picture cut into parts, and the simple rancher is drawn after it. They are not in Figma or in COMPONENTS.md. Each one is its own file in `src/components/DataDisplay/mascots`. `MascotLogoFull` and `MascotRancherSimpleFull` show the whole character waving, and `MascotLogoBubble` puts the logo one in a speech bubble. `MascotFlat.jsx` has both characters in flat 2D, each in full and in a speech bubble; nothing uses them yet.

```jsx
<AiChatbot mascot={MascotRancher} onAsk={ask} />
<MascotRancher size={54} label="Ask Cattlytics" onClick={open} />
```

`npx vite mascots --config vite.config.js` opens the Dashboard template with a list of the mascots above it, to try each one as the floating button. That page is published on its own, apart from the library. `mascots/draw.mjs` draws the logo and the simple rancher again, for example after a green in `tokens.css` changes.

## Animation

Figma has no motion designs, so the animations were chosen here. Each one ends on the Figma design, and none run for people who ask their device for reduced motion.

## Not designed in Figma

These states have no Figma design, so they are left out or fall back to the browser:

- the header search when focused or expanded
- hover and loading for Button; hover, disabled and nested for Sidebar Item
- disabled and error for checkbox, radio and toggle
- a finished stepper step, a chosen file in File Upload and a calendar event popover
- an open date calendar (Input Date opens the browser's own)
- components made for phones

## Own templates

"Create new template" opens the page builder (`src/browser/Builder.jsx`): the side menu, the top bar and rows of containers. `tidy` in `screen.js` moves the title card of older templates into the top bar. `src/browser/widgets.jsx` lists the widgets it offers, most of them the cards from `src/templates/widgets.jsx`. `folders.js` sorts them into the folders of the side panel. `FreeBuilder.jsx` opens templates saved before there were containers. `TextLayer.jsx` lets someone change the texts of a placed component; the changes are saved with the template and the component itself stays as it is. `SideMenu.jsx` is the menu of one template: its items can be renamed, added, removed and moved without touching the library's Sidebar. `useSaved.js` keeps each template in the browser at once and then in `data/users/<id>` of the published page's database, which only that person can read. `TemplatesPage.jsx` lists every template at `#templates`. An own template opens to look at (`TemplatePage.jsx`, `#my-<id>`), and `.edit` at the end of the address opens it in the builder. Save leads back to the view. Edit on one of the four ready-made screens starts a copy made of rows and widgets (`copies.js`); the screen itself never changes. `Shared.jsx` shows one template on its own at `#shared-<file id>`: sharing uploads a copy of that template to the page's file store, and deleting the file turns the link off. A file cannot be changed, so sharing a changed template makes a new link. The four ready templates have fixed links, such as `#shared-t-dashboard`. The published page must declare the `db`, `user` and `assets` capabilities for this, and `downloads` for the chatbot's Download Data button. Without the first two, templates stay in the browser, and without the third nobody sees Share. Only people who can edit the published page can share.
