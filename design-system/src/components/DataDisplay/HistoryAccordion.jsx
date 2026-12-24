import { useState } from 'react';
import { Minus, Plus } from '../Icons';
import { cx, useValue } from '../shared.jsx';
import { HistoryRow } from './HistoryRow.jsx';

// One month of the History page. An activity is { id } and the props of a HistoryRow.
// The timeline has a dot for each activity, and a larger one for each that is open.
export function HistoryAccordion({ title, activities, expanded, defaultExpanded = false, onExpandedChange, defaultOpen, onHistory, onEdit }) {
  const [open, setOpen] = useValue(expanded, defaultExpanded, onExpandedChange);
  const [shown, setShown] = useState(defaultOpen === undefined ? [] : [defaultOpen]);
  return (
    <section className={cx('cl-history-month', open && 'is-open')}>
      <h3>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span>
            {title}
            <small>{activities.length} {activities.length === 1 ? 'Activity' : 'Activities'}</small>
          </span>
          <i>{open ? <Minus size={16} /> : <Plus size={16} />}</i>
        </button>
      </h3>
      {open && (
        <ol>
          {activities.map(({ id, ...activity }) => (
            <li key={id} className={shown.includes(id) ? 'is-open' : undefined}>
              <HistoryRow
                {...activity}
                expanded={shown.includes(id)}
                onExpandedChange={(on) => setShown(on ? [...shown, id] : shown.filter((o) => o !== id))}
                onHistory={onHistory && (() => onHistory(id))}
                onEdit={onEdit && (() => onEdit(id))}
              />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
