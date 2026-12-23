export const CATEGORIES = ['Foundations', 'Navigation', 'Actions', 'Forms', 'Data Display', 'Feedback', 'States', 'Icons'];

// The screens in src/templates. `page` is the screen's name in their App.
export const TEMPLATES = [
  { id: 't-dashboard', name: 'Dashboard', page: 'Dashboard' },
  { id: 't-cattle', name: 'Manage Cattle', page: 'Cattle' },
  { id: 't-analytics', name: 'Analytics', page: 'Analytics' },
];

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function indexLibrary(entries) {
  const items = entries.map((o) => ({
    ...o,
    category: o.ref ? 'Foundations' : o.name.split('/')[0],
    id: (o.ref ? 'reference-' : 'c-') + slug(o.name),
  }));
  return {
    items,
    byName: Object.fromEntries(items.map((o) => [o.name, o])),
    byId: Object.fromEntries(items.map((o) => [o.id, o])),
  };
}

export function resolveRoute(library, hash) {
  const item = library.byId[hash];
  if (item) return { item, category: item.category };
  const template = TEMPLATES.find((t) => t.id === hash);
  if (template) return { template, category: 'Templates' };
  return { category: CATEGORIES.find((c) => slug(c) === hash) || '' };
}

export const componentsIn = (items, category) =>
  items.filter((o) => !o.ref && (!category || o.category === category));

const words = (q) => q.trim().toLowerCase().split(/\s+/);

export const matchesName = (item, q) => words(q).every((w) => item.name.toLowerCase().includes(w));

export function matchesAll(item, q) {
  const text = [item.name, item.desc, item.group, ...item.variants.map((v) => v.name)].join(' ').toLowerCase();
  return words(q).every((w) => text.includes(w));
}

// "Type=Primary, Size=Large" -> { Type: 'Primary', Size: 'Large' }
export const parseVariant = (name) =>
  Object.fromEntries(
    name
      .split(', ')
      .filter(Boolean)
      .map((p) => [p.slice(0, p.indexOf('=')), p.slice(p.indexOf('=') + 1)]),
  );

// Not every combination exists in Figma, so take the closest variant that has the chosen value.
export function closestVariant(options, current, key, value) {
  let best = current;
  let bestScore = -1;
  options.forEach((option, i) => {
    if (option[key] !== value) return;
    const score = Object.keys(option).filter((k) => option[k] === options[current][k]).length;
    if (score > bestScore) [best, bestScore] = [i, score];
  });
  return best;
}

// Points to the existing component in code and in Figma. No file link, because the published page is public.
export function promptFor(item, variant, { name, file }) {
  const named = variant.name ? `, variant "${variant.name}"` : '';
  return `Use the existing Cattlytics component "${item.name}"${named}: the React component ${name} in design-system/${file} (Figma: Cattlytics Main file, node ${variant.node}). Reuse it exactly, don't redraw it.`;
}

export const templatePrompt = (name, about) => `Create a new Cattlytics screen template called "${name}" in React.
${about ? `It should show: ${about}\n` : ''}Build it only from the existing components in design-system/src/components, and follow the current templates in design-system/src/templates for the header, side menu, spacing and styles. Do not redesign, invent or duplicate components. If one is missing, ask me first.
Add the screen to PAGES in design-system/src/templates/App.jsx and to TEMPLATES in design-system/src/browser/library.js, so it appears in the Templates tab.`;
