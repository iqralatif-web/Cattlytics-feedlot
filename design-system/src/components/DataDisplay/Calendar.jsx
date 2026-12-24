import { cx, kebab } from '../shared.jsx';

// Type: Orange, Green, Blue, Cancelled or Pending.
export function CalendarEvent({ type = 'Green', label, ...props }) {
  return <button type="button" className={cx('cl-event', `is-${kebab(type)}`)} title={label} {...props}>{label}</button>;
}

// An event is { type, label }. The first two show, the rest are counted.
export function CalendarDay({ day, today, events = [], onEvent, onMore }) {
  return (
    <div className={cx('cl-day', today && 'is-today')}>
      <b aria-current={today ? 'date' : undefined}>{day}</b>
      {events.slice(0, 2).map((e, i) => <CalendarEvent key={i} {...e} onClick={() => onEvent?.(e)} />)}
      {events.length > 2 && <button type="button" onClick={onMore}>{events.length - 2} more</button>}
    </div>
  );
}
