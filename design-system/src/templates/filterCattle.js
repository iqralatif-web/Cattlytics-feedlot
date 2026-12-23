// An empty filter matches everything. "Pregnant Cow" is a cow with that breeding status, not a type of its own.
export function filterCattle(cattle, { type, location, group, breed, detail, query = '', field = 'earTag' }) {
  const text = query.trim().toLowerCase();
  return cattle.filter((c) =>
    (!type || (type === 'Pregnant Cow' ? c.type === 'Cow' && c.detail === 'Pregnant' : c.type === type)) &&
    (!location || c.location === location) &&
    (!group || c.group === group) &&
    (!breed || c.breed === breed) &&
    (!detail || c.detail === detail) &&
    (!text || (c[field] !== 'N/A' && c[field].toLowerCase().includes(text))));
}
