import { cx } from '../shared.jsx';

// The floating label, helper text and error shared by the text fields and dropdowns.
export function Field({ as: Tag = 'div', label, required, helper, error, state, className, children }) {
  return (
    <Tag className={cx('cl-field', error && 'is-error', state === 'Focused' && 'is-focused', state === 'Disabled' && 'is-disabled', className)}>
      <div className="cl-field-box">{children}</div>
      {error ? <span className="cl-field-note" role="alert">{error}</span> : helper && <span className="cl-field-note">{helper}</span>}
      {label && (
        <span className="cl-field-label">
          {label}
          {required && <i>*</i>}
        </span>
      )}
    </Tag>
  );
}
