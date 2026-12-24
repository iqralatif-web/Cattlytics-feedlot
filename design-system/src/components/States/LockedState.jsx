import { Button } from '../Actions/Button.jsx';
import { LockIllustration } from '../illustrations.jsx';

export function LockedState({ message, primaryAction, onPrimary, secondaryAction, onSecondary }) {
  return (
    <div className="cl-locked">
      <LockIllustration />
      <p>{message}</p>
      <div>
        {secondaryAction && <Button type="Secondary" onClick={onSecondary}>{secondaryAction}</Button>}
        {primaryAction && <Button onClick={onPrimary}>{primaryAction}</Button>}
      </div>
    </div>
  );
}
