const cell = (value) => `"${String(value).replaceAll('"', '""')}"`;
export const csvOf = ({ columns, rows }) => [columns, ...rows].map((row) => row.map(cell).join(',')).join('\n');
