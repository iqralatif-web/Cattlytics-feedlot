// The page numbers to show: the ends, the current page and its neighbours, with gaps as '...'.
export function pageList(page, count) {
  if (count <= 5) return Array.from({ length: count }, (_, i) => i + 1);
  if (page <= 3) return [1, 2, 3, ...(page === 3 ? [4] : []), '...', count];
  if (page >= count - 2) return [1, '...', ...(page === count - 2 ? [count - 3] : []), count - 2, count - 1, count];
  return [1, '...', page - 1, page, page + 1, '...', count];
}
