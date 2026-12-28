export const CATEGORIES = ['Foundations', 'Navigation', 'Actions', 'Forms', 'Data Display', 'Feedback', 'States', 'Icons'];

// The screens in src/templates. `page` is the screen's name in their App.
export const TEMPLATES = [
  { id: 't-dashboard', name: 'Dashboard', page: 'Dashboard' },
  { id: 't-cattle', name: 'Manage Cattle', page: 'Cattle' },
  { id: 't-analytics', name: 'Analytics', page: 'Analytics' },
  { id: 't-history', name: 'History', page: 'History' },
];

// Ends the address of an own template that is open for editing.
export const EDIT = '.edit';

// The phone app's screens, in the order of its bottom navigation.
export const MOBILE_TEMPLATES = [
  { id: 'mobile-t-dashboard', name: 'Dashboard', page: 'Dashboard' },
  { id: 'mobile-t-cattle', name: 'Cattle', page: 'Cattle' },
  { id: 'mobile-t-activities', name: 'Activities', page: 'Activities' },
  { id: 'mobile-t-history', name: 'History', page: 'Timeline' },
  { id: 'mobile-t-notifications', name: 'Notifications', page: 'Notifications' },
];

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function indexLibrary(entries) {
  const items = entries.map((o) => ({
    ...o,
    path: o.name.replace(/^Mobile\//, ''),
    category: o.ref ? 'Foundations' : o.name.replace(/^Mobile\//, '').split('/')[0],
    id: (o.ref ? 'reference-' : 'c-') + slug(o.name),
  }));
  return {
    items,
    byName: Object.fromEntries(items.map((o) => [o.name, o])),
    byId: Object.fromEntries(items.map((o) => [o.id, o])),
  };
}

export const isMobile = (hash) => /^(c-)?mobile(-|$)/.test(hash);

export function resolveRoute({ web, mobile }, hash) {
  if (!isMobile(hash)) return resolveWeb(web, hash);
  const item = mobile.byId[hash];
  if (item) return { mobile: true, item, category: item.category };
  const template = MOBILE_TEMPLATES.find((t) => t.id === hash);
  if (template) return { mobile: true, template, category: 'Templates' };
  if (hash === 'mobile-templates') return { mobile: true, template: { id: hash, all: true }, category: 'Templates' };
  return { mobile: true, category: CATEGORIES.find((c) => 'mobile-' + slug(c) === hash) || '' };
}

function resolveWeb(library, hash) {
  const item = library.byId[hash];
  if (item) return { item, category: item.category };
  const template = TEMPLATES.find((t) => t.id === hash);
  if (template) return { template, category: 'Templates' };
  if (hash === 'templates') return { template: { id: hash, all: true }, category: 'Templates' };
  if (hash.startsWith('my-')) return { template: { id: hash.replace(EDIT, ''), own: true, edit: hash.endsWith(EDIT) }, category: 'Templates' };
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
  return `Use the existing Cattlytics component "${item.name}"${named}: the React component ${name} in design-system/${file}${variant.node && ` (Figma: Cattlytics Main file, node ${variant.node})`}. Reuse it exactly, don't redraw it.`;
}
