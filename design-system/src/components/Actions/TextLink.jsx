import { cx, kebab } from '../shared.jsx';

// Type: Primary or Neutral. Renders a link with href, otherwise a button.
export function TextLink({ type = 'Primary', underline = false, href, children, ...props }) {
  const className = cx('cl-link', `is-${kebab(type)}`, underline && 'is-underlined');
  return href ? <a className={className} href={href} {...props}>{children}</a> : <button type="button" className={className} {...props}>{children}</button>;
}
