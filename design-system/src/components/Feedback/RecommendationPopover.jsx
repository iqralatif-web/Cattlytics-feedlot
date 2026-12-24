import { Button } from '../Actions/Button.jsx';

export function RecommendationPopover({ title, children, primaryAction, onPrimary, secondaryAction, onSecondary }) {
  return (
    <section className="cl-recommend" aria-label={title}>
      <h3>{title}</h3>
      <p>{children}</p>
      <div>
        {secondaryAction && <Button type="Secondary" size="Medium" onClick={onSecondary}>{secondaryAction}</Button>}
        {primaryAction && <Button size="Medium" onClick={onPrimary}>{primaryAction}</Button>}
      </div>
    </section>
  );
}
