import { cloneElement, createElement, isValidElement, useEffect, useRef, useState } from 'react';

// Works with or without a value from the parent, like a native input does.
export function useValue(value, initial, onChange) {
  const [own, setOwn] = useState(initial);
  const current = value === undefined ? own : value;
  const change = (next) => {
    setOwn(next);
    onChange?.(next);
  };
  return [current, change];
}

// An icon prop takes an icon component (Bell) or an element with its own colour (<Bell color="#F5222D" />).
export function drawIcon(icon, size) {
  if (!icon) return null;
  return isValidElement(icon) ? cloneElement(icon, { size }) : createElement(icon, { size });
}

export const cx = (...names) => names.filter(Boolean).join(' ');

// "Plain Destructive" -> "plain-destructive"
export const kebab = (s) => s.toLowerCase().replace(/ /g, '-');

// Open state, outside clicks and keyboard for the dropdowns.
export function useListbox({ count, onPick, disabled, defaultOpen = false, multiple = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(0);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => box.current?.contains(e.target) || setOpen(false);
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const pick = (i) => {
    onPick(i);
    if (!multiple) setOpen(false);
  };
  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      if (open && count) setActive((active + step + count) % count);
      setOpen(true);
    } else if (open && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      if (count) pick(active);
    } else if (e.key === 'Escape' && open) {
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === 'Tab') setOpen(false);
  };
  return {
    box,
    open,
    active,
    trigger: { type: 'button', role: 'combobox', 'aria-expanded': open, 'aria-haspopup': 'listbox', disabled, onKeyDown, onClick: () => setOpen(!open) },
    option: (i) => ({ onClick: () => pick(i), onPointerMove: () => setActive(i) }),
  };
}
