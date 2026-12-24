import { EmptyIllustration } from '../illustrations.jsx';

export function EmptyState({ title, description }) {
  return (
    <div className="cl-empty">
      <EmptyIllustration />
      <b>{title}</b>
      <p>{description}</p>
    </div>
  );
}
