import { useEffect, useRef } from 'react';

// With children it opens over the page as a modal dialog. Escape and a click outside call onClose.
export function Backdrop({ children, onClose, label }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    return () => element.close();
  }, []);
  if (!children) return <div className="cl-backdrop" />;
  return (
    <dialog
      ref={dialog}
      className="cl-backdrop"
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      {children}
    </dialog>
  );
}
