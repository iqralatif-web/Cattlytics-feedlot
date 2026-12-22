import { LeftCaret, RightCaret } from '../Icons';
import { cx, kebab, useValue } from '../shared.jsx';
import { pageList } from './pages.js';

// State: Default, Current or Ellipsis.
export function PaginationItem({ label, state = 'Default', ...props }) {
  const className = cx('cl-page', `is-${kebab(state)}`);
  if (label === '...') return <span className={className}>{label}</span>;
  return (
    <button type="button" className={className} aria-label={`Page ${label}`} aria-current={state === 'Current' ? 'page' : undefined} {...props}>
      {label}
    </button>
  );
}

export function Pagination({ count, page, defaultPage = 1, onChange }) {
  const [current, go] = useValue(page, defaultPage, onChange);
  const pages = pageList(current, count);
  return (
    <nav className="cl-pagination" aria-label="Pagination">
      <button type="button" disabled={current <= 1} onClick={() => go(current - 1)}>
        <LeftCaret size={16} />
        Previous
      </button>
      {pages.map((p, i) => {
        // Figma draws the gap and the last page after it in the Ellipsis style.
        const quiet = p === '...' || (i === pages.length - 1 && pages[i - 1] === '...');
        return <PaginationItem key={i} label={String(p)} state={p === current ? 'Current' : quiet ? 'Ellipsis' : 'Default'} onClick={() => go(p)} />;
      })}
      <button type="button" disabled={current >= count} onClick={() => go(current + 1)}>
        Next
        <RightCaret size={16} />
      </button>
    </nav>
  );
}
