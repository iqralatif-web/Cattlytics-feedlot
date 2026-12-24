import { useEffect, useRef } from 'react';
import { ContactUs, CreditCard, Home, Logout, Settings, User } from '../Icons';
import { cx } from '../shared.jsx';
import { Menu } from './Menu.jsx';

// Type: Default or Danger. Hover and keyboard focus look like State=Highlighted.
export function MenuItem({ icon: Icon, label, type = 'Default', highlighted, ...props }) {
  return (
    <button type="button" role="menuitem" className={cx('cl-option is-item', type === 'Danger' && 'is-danger', highlighted && 'is-selected')} {...props}>
      <Icon size={16} />
      {label}
    </button>
  );
}

// autoFocus: for a menu opened by a button. It takes the focus, and gives it back when it closes.
export function ActionMenu({ label, autoFocus, children }) {
  const list = useRef(null);
  useEffect(() => {
    if (!autoFocus) return;
    const opener = document.activeElement;
    list.current.querySelector('button').focus();
    // Only when closing left the focus nowhere, so a click on another control keeps it.
    return () => document.activeElement === document.body && opener.focus();
  }, [autoFocus]);
  const move = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const items = [...list.current.querySelectorAll('button')];
    items.at((items.indexOf(document.activeElement) + step) % items.length).focus();
  };
  return (
    <div ref={list}>
      <Menu role="menu" aria-label={label} onKeyDown={move}>{children}</Menu>
    </div>
  );
}

const ITEMS = [
  ['My Profile', User],
  ['Ranch Preferences', Home],
  ['Subscription', CreditCard],
  ['System Configurations', Settings],
  ['Contact Us', ContactUs],
];

export function ProfileMenu({ onSelect, autoFocus }) {
  return (
    <ActionMenu label="Profile" autoFocus={autoFocus}>
      {ITEMS.map(([label, icon]) => <MenuItem key={label} icon={icon} label={label} onClick={() => onSelect?.(label)} />)}
      <hr />
      <MenuItem icon={Logout} label="Sign Out" type="Danger" onClick={() => onSelect?.('Sign Out')} />
    </ActionMenu>
  );
}
