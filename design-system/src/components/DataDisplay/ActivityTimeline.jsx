import { useEffect, useRef, useState } from 'react';
import { IconButton } from '../Actions/IconButton.jsx';
import { TextLink } from '../Actions/TextLink.jsx';
import { ActionMenu, MenuItem } from '../Forms/ProfileMenu.jsx';
import { EditLine, History, Home, NotificationOption } from '../Icons';
import { cx, drawIcon } from '../shared.jsx';

// The circle of a category: its fill, and its icon in a darker shade of the same color.
const TONES = {
  Health: ['tertiary-50', 'tertiary-800'],
  Movement: ['primary-50', 'primary-700'],
  'Sales & losses': ['secondary-50', 'secondary-900'],
  Other: ['black-100', 'black-700'],
};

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

function Entry({ activity, selected, onView, onHistory, onEdit }) {
  const { icon, when, title, user, count, category, place } = activity;
  const [fill, color] = TONES[category] ?? TONES.Other;
  return (
    <li className={cx(selected && 'is-selected')}>
      <i style={{ background: `var(--cl-${fill})`, color: `var(--cl-${color})` }}>{drawIcon(icon, 20)}</i>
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

// An activity is { id, icon, when, title, user, count, category, place }. `selected` is the id of the one whose details are open.
export function ActivityTimeline({ activities, selected, ...actions }) {
  return (
    <ol className="cl-timeline">
      {activities.map((activity) => <Entry key={activity.id} activity={activity} selected={activity.id === selected} {...actions} />)}
    </ol>
  );
}
