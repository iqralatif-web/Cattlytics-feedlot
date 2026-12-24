import { Button } from '../Actions/Button.jsx';
import { Accessibility, Bell, BellFilled, DownChevron, HelpOutline, Video } from '../Icons';
import { useValue } from '../shared.jsx';

// State: Default, Unread or Open. The count is for screen readers; the button shows a dot.
export function NotificationButton({ state = 'Default', count, ...props }) {
  const open = state === 'Open';
  const Icon = open ? BellFilled : Bell;
  return (
    <button type="button" className="cl-header-icon cl-bell" aria-label={count ? `Notifications, ${count} unread` : 'Notifications'} aria-expanded={open} {...props}>
      <Icon />
      {state === 'Unread' && <i />}
    </button>
  );
}

export function Profile({ initials, name, ...props }) {
  return (
    <button type="button" className="cl-profile" aria-label={`Profile: ${name}`} title={name} {...props}>
      <span className="cl-avatar">{initials}</span>
      <DownChevron size={16} />
    </button>
  );
}

// State: Default or Notifications open. actions are the page's buttons: { label, icon, onClick }.
export function Header({ title, description, actions = [], state, defaultState = 'Default', onStateChange, count, initials, name, onProfile, profileOpen }) {
  const [current, setCurrent] = useValue(state, defaultState, onStateChange);
  const open = current === 'Notifications open';
  return (
    <header className="cl-header">
      <div>
        <div className="cl-header-title">
          <h1>{title}</h1>
          {description && <p title={description}>{description}</p>}
        </div>
        <div className="cl-header-icons">
          <button type="button" className="cl-header-icon is-green" aria-label="Accessibility" title="Accessibility"><Accessibility /></button>
          <button type="button" className="cl-header-icon" aria-label="Video guides" title="Video guides"><Video /></button>
          <button type="button" className="cl-header-icon" aria-label="Help" title="Help"><HelpOutline /></button>
          <NotificationButton state={open ? 'Open' : count ? 'Unread' : 'Default'} count={count} title="Notifications" onClick={() => setCurrent(open ? 'Default' : 'Notifications open')} />
        </div>
        {actions.length > 0 && <div className="cl-header-actions">{actions.map(({ label, ...action }) => <Button key={label} size="Medium" title={label} {...action}><span>{label}</span></Button>)}</div>}
        <Profile initials={initials} name={name} onClick={onProfile} aria-expanded={profileOpen} />
      </div>
    </header>
  );
}
