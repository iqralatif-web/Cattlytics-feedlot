import { Button } from '../Actions/Button.jsx';
import { cx, kebab } from '../shared.jsx';
import { Spinner } from '../States/Spinner.jsx';
import { InlineAlert } from './InlineAlert.jsx';

// Type: Confirm, Success, Loading, Import or Form. Put it inside a Backdrop to open it over the page.
export function Modal({ type = 'Confirm', title, children, alert, fileName, fileSize, status, primaryAction, onPrimary, secondaryAction, onSecondary }) {
  return (
    <section className={cx('cl-modal', `is-${kebab(type)}`)} aria-label={title}>
      <h2>{title}</h2>
      {fileName && <div className="cl-modal-file"><b>{fileName}</b><span>{fileSize}</span></div>}
      {typeof children === 'string' ? <p>{children}</p> : children}
      {alert && <InlineAlert>{alert}</InlineAlert>}
      {type === 'Loading' && <div className="cl-modal-progress" role="status"><Spinner />{status}</div>}
      {(primaryAction || secondaryAction) && (
        <footer>
          {secondaryAction && <Button type={type === 'Confirm' ? 'Tertiary' : 'Secondary'} onClick={onSecondary}>{secondaryAction}</Button>}
          {primaryAction && <Button onClick={onPrimary}>{primaryAction}</Button>}
        </footer>
      )}
    </section>
  );
}
