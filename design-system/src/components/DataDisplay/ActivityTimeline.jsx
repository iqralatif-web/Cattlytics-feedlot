import { useEffect, useRef, useState } from 'react';
import { IconButton } from '../Actions/IconButton.jsx';
import { TextLink } from '../Actions/TextLink.jsx';
import { ActionMenu, MenuItem } from '../Forms/ProfileMenu.jsx';
import { EditLine, History, Home, NotificationOption } from '../Icons';
import { cx, drawIcon, useValue } from '../shared.jsx';
import { Tag } from './Badges.jsx';

// The color of an activity's circle and tag.
const TONES = { Health: 'tertiary-600', Movement: 'primary-600', 'Sales & losses': 'secondary-900', Other: 'tertiary-900' };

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

function Entry({ activity, selected, onView, onHistory, onEdit, children }) {
  const { icon, when, title, user, count, category, place } = activity;
  return (
    <li className={cx(selected && 'is-selected')} style={{ '--tone': `var(--cl-${TONES[category] ?? 'black-700'})` }}>
      <i>{drawIcon(icon, 20)}</i>
      <div>
        <div>
          <time>{when}</time>
          <h3>{title}</h3>
          <p>
            <span><b aria-hidden="true">{user.split(' ').map((word) => word[0]).join('').slice(0, 2)}</b>{user}</span>
            <span>{count} {count === 1 ? 'animal' : 'animals'}</span>
            <Tag type="Category">{category}</Tag>
            {place && <span><Home size={14} />{place}</span>}
          </p>
        </div>
        {onView && <TextLink aria-label={`View details of ${title}, ${when}`} onClick={() => onView(activity)}>View details</TextLink>}
        {(onHistory || onEdit) && <More title={title} onHistory={onHistory && (() => onHistory(activity))} onEdit={onEdit && (() => onEdit(activity))} />}
      </div>
      {children}
    </li>
  );
}

// An activity is { id, icon, when, title, user, count, category, place, similar }. `similar` holds activities
// of the same kind, which stay behind a button. `selected` is the id of the activity whose details are open.
export function ActivityTimeline({ activities, selected, shown, defaultShown = [], onShownChange, ...actions }) {
  const [open, setOpen] = useValue(shown, defaultShown, onShownChange);
  const entry = (activity, more) => <Entry key={activity.id} activity={activity} selected={activity.id === selected} {...actions}>{more}</Entry>;
  return (
    <ol className="cl-timeline">
      {activities.flatMap(({ similar = [], ...activity }) => {
        if (!similar.length) return entry(activity);
        const isOpen = open.includes(activity.id);
        const more = (
          <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? open.filter((id) => id !== activity.id) : [...open, activity.id])}>
            <NotificationOption size={16} />
            {isOpen ? 'Hide' : 'Show'} {similar.length} similar {similar.length === 1 ? 'activity' : 'activities'}
          </button>
        );
        return [entry(activity, more), ...(isOpen ? similar.map((o) => entry(o)) : [])];
      })}
    </ol>
  );
}
