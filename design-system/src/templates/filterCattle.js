const any = (chosen, value) => !chosen?.length || chosen.includes(value);

// An empty filter matches everything. "Pregnant Cow" is a cow with that breeding status, not a type of its own.
export function filterCattle(cattle, { type, location, group, breed, vaccine, colors, statuses, locks, types, withdrawals, query = '', field = 'earTag' }) {
  const text = query.trim().toLowerCase();
  return cattle.filter((c) =>
    (!type || (type === 'Pregnant Cow' ? c.type === 'Cow' && c.detail === 'Pregnant' : c.type === type)) &&
    (!location || c.location === location) &&
    (!group || c.group === group) &&
    (!breed || c.breed === breed) &&
    (!vaccine || c.vaccine === vaccine) &&
    any(colors, c.tagColor) &&
    any(statuses, c.status) &&
    any(locks, c.lock) &&
    any(types, c.type) &&
    any(withdrawals, c.withdrawal) &&
    (!text || (c[field] !== 'N/A' && c[field].toLowerCase().includes(text))));
}
