import { Logo } from '../Foundations/Logo.jsx';
import { Bell, BellFilled, CaretSmall } from '../Icons';
import { useValue } from '../shared.jsx';

// State: Default, Unread or Open.
export function NotificationButton({ state = 'Default', count, ...props }) {
  const open = state === 'Open';
  const Icon = open ? BellFilled : Bell;
  return (
    <button type="button" className="cl-bell" aria-label={count ? `Notifications, ${count} unread` : 'Notifications'} aria-expanded={open} {...props}>
      <Icon size={20} />
      {state !== 'Default' && <span>{count}</span>}
    </button>
  );
}

export function Profile({ initials, name, ...props }) {
  return (
    <button type="button" className="cl-profile" {...props}>
      <span className="cl-avatar">{initials}</span>
      <span className="cl-profile-name">
        {name}
        <CaretSmall size={16} />
      </span>
    </button>
  );
}

// State: Default or Notifications open. Children go before the notification button.
export function Header({ state, defaultState = 'Default', onStateChange, count, initials, name, onProfile, profileOpen, children }) {
  const [current, setCurrent] = useValue(state, defaultState, onStateChange);
  const open = current === 'Notifications open';
  return (
    <header className="cl-header">
      <Logo />
      <div>
        {children}
        <NotificationButton state={open ? 'Open' : count ? 'Unread' : 'Default'} count={count} onClick={() => setCurrent(open ? 'Default' : 'Notifications open')} />
        <Profile initials={initials} name={name} onClick={onProfile} aria-expanded={profileOpen} />
      </div>
    </header>
  );
}
