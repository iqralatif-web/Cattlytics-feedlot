import { useId } from 'react';

// With children it shows above them on hover and focus. Without, it is the bubble alone.
export function Tooltip({ text, children }) {
  const id = useId();
  const bubble = (
    <span className="cl-tooltip" role="tooltip" id={id}>
      <span>{text}</span>
      <svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><path d="M0 0H24L12 16L0 0Z" fill="currentColor" /></svg>
    </span>
  );
  if (!children) return bubble;
  return (
    <span className="cl-tooltip-anchor" aria-describedby={id}>
      {children}
      {bubble}
    </span>
  );
}
