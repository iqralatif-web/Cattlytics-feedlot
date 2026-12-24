import { Chip } from '../DataDisplay/Badges.jsx';
import { Bell } from '../Icons';
import { cx, drawIcon } from '../shared.jsx';

// State: Unread or Read.
export function NotificationItem({ icon = Bell, title, earTag, time, message, state = 'Read', ...props }) {
  return (
    <button type="button" className={cx('cl-notice', state === 'Unread' && 'is-unread')} {...props}>
      <i>{drawIcon(icon, 24)}</i>
      <span>
        <span>
          <b>{title}</b>
          {earTag && <Chip type="Ear Tag">{earTag}</Chip>}
          <time>{time}</time>
        </span>
        <span>{message}</span>
      </span>
    </button>
  );
}

// today and earlier are lists of NotificationItem props, each with an id.
export function NotificationPanel({ title = 'Notifications', todayLabel = 'Today', earlierLabel = 'Earlier', today = [], earlier = [], onOpen }) {
  const group = (label, items) =>
    items.length > 0 && (
      <>
        <h3>{label}</h3>
        {items.map(({ id, ...item }) => <NotificationItem key={id} {...item} onClick={() => onOpen?.(id)} />)}
      </>
    );
  return (
    <section className="cl-notices" aria-label={title}>
      <h2>{title}</h2>
      {group(todayLabel, today)}
      {group(earlierLabel, earlier)}
    </section>
  );
}
