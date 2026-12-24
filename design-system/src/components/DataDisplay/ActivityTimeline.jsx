import { useEffect, useRef, useState } from 'react';
import { IconButton } from '../Actions/IconButton.jsx';
import { TextLink } from '../Actions/TextLink.jsx';
import { ActionMenu, MenuItem } from '../Forms/ProfileMenu.jsx';
import { EditLine, History, Home, NotificationOption } from '../Icons';
import { cx, drawIcon, kebab } from '../shared.jsx';

function More({ title, onHistory, onEdit }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => box.current?.contains(e.target) || setOpen(false);
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  const pick = (action) => () => {
    setOpen(false);
    action();
  };
  return (
    <div
      ref={box}
      onKeyDown={(e) => {
        if (e.key === 'Escape' || e.key === 'Tab') setOpen(false);
      }}
    >
      <IconButton type="Plain" icon={NotificationOption} label={`More for ${title}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open && (
        <ActionMenu label={`More for ${title}`} autoFocus>
          {onHistory && <MenuItem icon={History} label="View changes" onClick={pick(onHistory)} />}
          {onEdit && <MenuItem icon={EditLine} label="Edit" onClick={pick(onEdit)} />}
        </ActionMenu>
      )}
    </div>
  );
}

// One activity, for inside a list with the class cl-timeline. Color: Primary, Secondary, Tertiary or Black.
export function ActivityTimelineItem({ activity, color = 'Primary', selected, onView, onHistory, onEdit }) {
  const { icon, when, title, user, count, place } = activity;
  return (
    <li className={cx(`is-${kebab(color)}`, selected && 'is-selected')}>
      <i>{drawIcon(icon, 20)}</i>
      <div>
        <div>
          <time>{when}</time>
          <h3><b>{user}</b> recorded <b>{title}</b> on {count} {count === 1 ? 'animal' : 'animals'}</h3>
          {place && <p><Home size={14} />{place}</p>}
        </div>
        {onView && <TextLink underline aria-label={`View details of ${title}, ${when}`} onClick={() => onView(activity)}>View details</TextLink>}
        {(onHistory || onEdit) && <More title={title} onHistory={onHistory && (() => onHistory(activity))} onEdit={onEdit && (() => onEdit(activity))} />}
      </div>
    </li>
  );
}

const COLORS = ['Primary', 'Secondary', 'Tertiary', 'Black'];

// The circles take turns in four colors.
// An activity is { id, icon, when, title, user, count, place }. `selected` is the id of the one whose details are open.
export function ActivityTimeline({ activities, selected, ...actions }) {
  return (
    <ol className="cl-timeline">
      {activities.map((activity, i) => <ActivityTimelineItem key={activity.id} activity={activity} color={COLORS[i % 4]} selected={activity.id === selected} {...actions} />)}
    </ol>
  );
}
