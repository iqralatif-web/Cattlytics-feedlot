// Months without a matching activity are left out. Dates are ISO texts, so they compare as they are.
export const NO_HISTORY_FILTERS = { query: '', type: '', activity: '', user: '', dates: ['', ''] };

export function filterHistory(months, { query, type, activity, user, dates: [from, to] }) {
  const tag = query.trim().toLowerCase();
  return months
    .map((m) => ({
      ...m,
      activities: m.activities.filter(
        (a) => a.animals.some((c) => c.earTag.toLowerCase().includes(tag) && (!type || c.type === type)) && (!activity || a.title === activity) && (!user || a.user === user) && (!from || a.date >= from) && (!to || a.date <= to),
      ),
    }))
    .filter((m) => m.activities.length);
}
