import { Button } from '../Actions/Button.jsx';
import { TextLink } from '../Actions/TextLink.jsx';
import { Close } from '../Icons';

// The children are the filter fields.
export function FilterDrawer({ title = 'Filters', children, onClose, onClear, onApply }) {
  return (
    <section className="cl-drawer" aria-label={title}>
      <header>
        <h2>{title}</h2>
        <button type="button" aria-label="Close" onClick={onClose}><Close size={20} /></button>
      </header>
      <div>{children}</div>
      <footer>
        <TextLink type="Neutral" onClick={onClear}>Clear all</TextLink>
        <Button onClick={onApply}>Apply</Button>
      </footer>
    </section>
  );
}
