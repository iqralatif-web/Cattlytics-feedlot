import { Button } from '../Actions/Button.jsx';

export function BulkActionBar({ countLabel, onSelectAll, onDeselectAll, action, icon, onAction }) {
  return (
    <div className="cl-bulk" role="region" aria-label="Bulk actions">
      <div>
        <b>{countLabel}</b>
        <span>
          <button type="button" onClick={onSelectAll}>Select all</button>
          <button type="button" onClick={onDeselectAll}>Deselect All</button>
        </span>
      </div>
      <Button size="Medium" icon={icon} onClick={onAction}>{action}</Button>
    </div>
  );
}
