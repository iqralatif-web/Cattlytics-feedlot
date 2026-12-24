import { Button } from '../Actions/Button.jsx';
import { Back } from '../Icons';
import { cx } from '../shared.jsx';

// Size of the title: Standard or Large. Pass onBack to show the back arrow.
export function PageHeader({ title, titleSize = 'Standard', description, onBack, primaryAction, onPrimary, secondaryAction, onSecondary }) {
  return (
    <div className={cx('cl-page-header', titleSize === 'Large' && 'is-large')}>
      <div>
        <div className="cl-page-title">
          {onBack && (
            <button type="button" aria-label="Back" onClick={onBack}>
              <Back size={16} />
            </button>
          )}
          <h1>{title}</h1>
        </div>
        {description && <p>{description}</p>}
      </div>
      {(primaryAction || secondaryAction) && (
        <div className="cl-page-actions">
          {secondaryAction && <Button type="Secondary" onClick={onSecondary}>{secondaryAction}</Button>}
          {primaryAction && <Button onClick={onPrimary}>{primaryAction}</Button>}
        </div>
      )}
    </div>
  );
}
