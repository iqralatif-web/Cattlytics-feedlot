import { DownCaret, UpCaret } from '../Icons';
import { useValue } from '../shared.jsx';
import { DetailItem } from './DetailItem.jsx';

// A detail is { label, value }.
export function HistoryRow({ day, month, title, meta, details = [], expanded, defaultExpanded = false, onExpandedChange }) {
  const [open, setOpen] = useValue(expanded, defaultExpanded, onExpandedChange);
  const Caret = open ? UpCaret : DownCaret;
  return (
    <div className="cl-history">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i>
          <b>{day}</b>
          {month}
        </i>
        <span>
          <b>{title}</b>
          {meta}
        </span>
        <Caret size={20} />
      </button>
      {open && <div>{details.map((d) => <DetailItem key={d.label} {...d} />)}</div>}
    </div>
  );
}
