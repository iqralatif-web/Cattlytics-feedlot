import { Fragment } from 'react';
import { Activities, Back, Bell, BellFilled, ChartPie, Delete, EditLine, Logout, Lots, Menu, Ration, RightCaret, Scheduler, Tick, Users } from '../Icons';
import { cx, drawIcon, useValue } from '../shared.jsx';
import { MobileButtonWithIcon } from './Actions.jsx';
import { Clock, MobileCowFilled, Signal } from './icons.jsx';

export { MobileCowFilled };

// The phone draws its own status bar and home indicator. These are for screens shown in a frame.
export const MobileStatusBar = () => <div className="cl-m-status" aria-hidden="true"><Clock /><Signal /></div>;
export const MobileHomeIndicator = () => <div className="cl-m-home" aria-hidden="true" />;

const IconButton = ({ icon, label, onClick }) => <button type="button" aria-label={label} onClick={onClick}>{drawIcon(icon, 24)}</button>;

// Type: Title, Home, Menu. actions: up to two of { icon, label, onClick }.
export function MobileHeader({ type = 'Title', title = 'Screen title', leadingIcon = Back, actions, onBack, onMenu, onSync }) {
  const list = actions ?? [{ icon: Delete, label: 'Delete' }, { icon: EditLine, label: 'Edit' }];
  if (type === 'Home') {
    return (
      <header className="cl-m-header is-home">
        <MobileStatusBar />
        <div>
          <IconButton icon={Menu} label="Menu" onClick={onMenu} />
          <MobileButtonWithIcon icon="Sync" onClick={onSync}>Sync Now</MobileButtonWithIcon>
        </div>
      </header>
    );
  }
  return (
    <header className={cx('cl-m-header', type === 'Menu' && 'is-menu')}>
      <MobileStatusBar />
      <div>
        <span><IconButton icon={leadingIcon} label="Back" onClick={onBack} /></span>
        {type === 'Menu' ? <i /> : <h2>{title}</h2>}
        <span>{type === 'Menu' ? <button type="button" className="cl-m-sync-link" onClick={onSync}>Sync Now</button> : list.map((a) => <IconButton key={a.label} {...a} />)}</span>
      </div>
    </header>
  );
}

export function MobileTabItem({ label, state = 'Default', ...props }) {
  const selected = state === 'Selected';
  return <button type="button" role="tab" aria-selected={selected} className={cx('cl-m-tab', selected && 'is-selected')} {...props}>{label}</button>;
}

// Figma has it for 2, 3 and 4 tabs.
export function MobileTabs({ items, value, defaultValue = items[0], onChange, ...props }) {
  const [current, select] = useValue(value, defaultValue, onChange);
  return (
    <div className={`cl-m-tabs is-${items.length}`} role="tablist" {...props}>
      {items.map((label) => <MobileTabItem key={label} label={label} state={label === current ? 'Selected' : 'Default'} onClick={() => select(label)} />)}
    </div>
  );
}

export function MobileBottomNavigationItem({ label, icon = Activities, state = 'Default', badge, ...props }) {
  const selected = state === 'Selected';
  return (
    <button type="button" className={cx('cl-m-nav-item', selected && 'is-selected')} aria-current={selected ? 'page' : undefined} {...props}>
      <i>{drawIcon(icon, 20)}{badge && <b>{badge}</b>}</i>
      {label}
    </button>
  );
}

const DESTINATIONS = [['Dashboard', Ration, ChartPie], ['Cattle', Lots, MobileCowFilled], ['Activities', Activities, Activities], ['Timeline', Scheduler, Scheduler], ['Notifications', Bell, BellFilled]];

// `badge` is the number of new notifications. It goes away on the Notifications screen.
export function MobileBottomNavigation({ active, defaultActive = 'Dashboard', onChange, badge }) {
  const [current, select] = useValue(active, defaultActive, onChange);
  return (
    <nav className="cl-m-nav" aria-label="Main">
      <div>
        {DESTINATIONS.map(([label, icon, filled]) => {
          const selected = label === current;
          return <MobileBottomNavigationItem key={label} label={label} icon={selected ? filled : icon} state={selected ? 'Selected' : 'Default'} badge={label === 'Notifications' && !selected ? badge : undefined} onClick={() => select(label)} />;
        })}
      </div>
      <MobileHomeIndicator />
    </nav>
  );
}

// Type: Default, Coming Soon, Sign Out.
export function MobileMenuItem({ label = 'Menu item', type = 'Default', icon, ...props }) {
  const out = type === 'Sign Out';
  return (
    <button type="button" className={cx('cl-m-menu-item', out && 'is-out')} disabled={type === 'Coming Soon'} {...props}>
      {drawIcon(icon || (out ? Logout : Users), 24)}
      <span>{label}</span>
      {type === 'Coming Soon' && <em>Coming Soon</em>}
      {type === 'Default' && <RightCaret size={20} />}
    </button>
  );
}

// Size: Large, Small.
export function MobilePill({ label, size = 'Large', state = 'Default', ...props }) {
  const selected = state === 'Selected';
  return <button type="button" className={cx('cl-m-pill', size === 'Small' && 'is-small', selected && 'is-selected')} aria-pressed={selected} {...props}>{label}</button>;
}

// State: Done, Current, Upcoming.
export function MobileStepperItem({ number, state = 'Upcoming', ...props }) {
  return <span className={`cl-m-step is-${state.toLowerCase()}`} aria-current={state === 'Current' ? 'step' : undefined} aria-label={`Step ${number}, ${state}`} {...props}>{state === 'Done' ? <Tick size={16} /> : number}</span>;
}

export function MobileStepper({ count = 3, current = 1 }) {
  return (
    <div className="cl-m-stepper" role="list">
      {Array.from({ length: count }, (_, i) => (
        <Fragment key={i}>
          {i > 0 && <i />}
          <MobileStepperItem role="listitem" number={String(i + 1).padStart(2, '0')} state={i < current ? 'Done' : i === current ? 'Current' : 'Upcoming'} />
        </Fragment>
      ))}
    </div>
  );
}
