import { useEffect, useRef } from 'react';
import { Menu } from '../components';
import { ContactUs, Logout, RanchManagement, Settings, Subscription, User } from '../components/Icons';

const ITEMS = [
  ['My Profile', User],
  ['Ranch Preferences', RanchManagement],
  ['Subscription', Subscription],
  ['System Configurations', Settings],
  ['Contact Us', ContactUs],
  ['Sign Out', Logout],
];

export function ProfileMenu({ onSelect }) {
  const list = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    list.current.querySelector('button').focus();
    return () => opener.focus();
  }, []);
  const move = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const items = [...list.current.querySelectorAll('button')];
    items.at((items.indexOf(document.activeElement) + step) % items.length).focus();
  };
  return (
    <div className="tpl-profile" ref={list}>
      <Menu role="menu" aria-label="Profile" onKeyDown={move}>
        {ITEMS.map(([label, Icon]) => (
          <button key={label} type="button" role="menuitem" className="cl-option" onClick={() => onSelect(label)}><Icon size={20} />{label}</button>
        ))}
      </Menu>
    </div>
  );
}
