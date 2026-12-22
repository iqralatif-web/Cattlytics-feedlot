import { Fragment } from 'react';
import { cx } from '../shared.jsx';

// State: Active or Upcoming.
export function StepperItem({ label, state = 'Upcoming', ...props }) {
  return (
    <div className={cx('cl-step', state === 'Active' && 'is-active')} aria-current={state === 'Active' ? 'step' : undefined} {...props}>
      <i />
      <span>{label}</span>
    </div>
  );
}

// Every step up to the current one is Active. Figma has no separate look for a finished step.
export function Stepper({ steps, current = 0 }) {
  return (
    <div className="cl-stepper" role="list">
      {steps.map((label, i) => (
        <Fragment key={label}>
          {i > 0 && <span className="cl-step-dots" aria-hidden="true">{Array.from({ length: 16 }, (_, dot) => <i key={dot} />)}</span>}
          <StepperItem role="listitem" label={label} state={i <= current ? 'Active' : 'Upcoming'} />
        </Fragment>
      ))}
    </div>
  );
}
