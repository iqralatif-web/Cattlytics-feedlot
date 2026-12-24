import { Button } from '../Actions/Button.jsx';
import { TextLink } from '../Actions/TextLink.jsx';
import { Close } from '../Icons';
import { cx } from '../shared.jsx';

// The children are the filter fields. Without onApply it has no buttons and shows other content, such as details.
export function FilterDrawer({ title = 'Filters', clearLabel = 'Clear all', className, children, onClose, onClear, onApply }) {
  return (
    <section className={cx('cl-drawer', className)} aria-label={title}>
      <header>
        <h2>{title}</h2>
        <button type="button" aria-label="Close" onClick={onClose}><Close size={20} /></button>
      </header>
      <div>{children}</div>
      {onApply && (
        <footer>
          <TextLink type="Neutral" onClick={onClear}>{clearLabel}</TextLink>
          <Button onClick={onApply}>Apply</Button>
        </footer>
      )}
    </section>
  );
}
