import { ArrowDown, TagFilled } from '../Icons';
import { cx, drawIcon, kebab } from '../shared.jsx';

// Status: Active, Sold, Dead, To Do, In Progress, Completed, Overdue, Reminder.
export function StatusBadge({ status, label = status, detail }) {
  return (
    <span className={cx('cl-status', `is-${kebab(status)}`)}>
      <i />
      {label}
      {detail && <span>{detail}</span>}
    </span>
  );
}

// Type: Completed, In Progress, Not Started, Complete, Incomplete, Priority High, Priority Low, Trend Down, Category, Activity, Count, New, Received.
export function Tag({ type, children = type }) {
  return (
    <span className={cx('cl-tag', `is-${kebab(type)}`)}>
      {type === 'Trend Down' && <ArrowDown size={12} />}
      {children}
    </span>
  );
}

// Type: Icon, Ear Tag, Overflow. Surface: Tint, White, and Green for Overflow.
export function Chip({ type = 'Icon', surface = 'Tint', icon, children }) {
  return (
    <span className={cx('cl-chip', `is-${kebab(type)}`, `is-${kebab(surface)}`)}>
      {type === 'Icon' && drawIcon(icon, 14)}
      {type === 'Ear Tag' && <TagFilled size={16} color="#F4B133" />}
      {children}
    </span>
  );
}

// The first ear tags, then a count of the rest.
export function EarTags({ tags, more, surface }) {
  return (
    <div className="cl-ear-tags">
      {tags.map((tag) => <Chip key={tag} type="Ear Tag" surface={surface}>{tag}</Chip>)}
      {more > 0 && <Chip type="Overflow" surface={surface}>+{more}</Chip>}
    </div>
  );
}

// Surface: Tint or White.
export function FactChip({ icon, label, value, surface = 'Tint' }) {
  return (
    <span className={cx('cl-fact', `is-${kebab(surface)}`)}>
      {drawIcon(icon, 14)}
      {label}
      {value && <span>{value}</span>}
    </span>
  );
}
