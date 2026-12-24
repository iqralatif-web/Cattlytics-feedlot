import { IconButton } from '../Actions/IconButton.jsx';
import { DownCaret, EditLine, History, UpCaret } from '../Icons';
import { useValue } from '../shared.jsx';
import { EarTags } from './Badges.jsx';
import { DetailItem } from './DetailItem.jsx';

// A detail is { label, value }. Four fit in a row, and a long text takes the room of three.
export const HistoryDetails = ({ items }) => (
  <div className="cl-history-details">
    {items.map((d) => <div key={d.label} className={d.value?.length > 60 ? 'is-long' : undefined}><DetailItem {...d} /></div>)}
  </div>
);

// `month` is the small text under the day: a month, or a weekday inside a month's list.
// `log` holds details too: who recorded and changed the entry, on a line of their own.
export function HistoryRow({ day, month, title, meta, tags = [], more, details = [], log = [], onHistory, onEdit, expanded, defaultExpanded = false, onExpandedChange }) {
  const [open, setOpen] = useValue(expanded, defaultExpanded, onExpandedChange);
  const Caret = open ? UpCaret : DownCaret;
  return (
    <div className="cl-history">
      <div>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i>
            <b>{day}</b>
            {month}
          </i>
          <span>
            <b>{title}</b>
            {meta}
          </span>
        </button>
        {onHistory && <IconButton type="Plain" icon={History} label={`Changes to ${title}`} onClick={onHistory} />}
        {onEdit && <IconButton type="Plain" icon={EditLine} label={`Edit ${title}`} onClick={onEdit} />}
        <Caret size={16} />
      </div>
      {open && (
        <div>
          {tags.length > 0 && <EarTags tags={tags} more={more} />}
          <HistoryDetails items={details} />
          {log.length > 0 && <HistoryDetails items={log} />}
        </div>
      )}
    </div>
  );
}
