import { EyeClosed, EyeOpen } from '../Icons';
import { useValue } from '../shared.jsx';
import { Field } from './Field.jsx';

export function InputPassword({ label = 'Password', helper, error, required, visible, defaultVisible = false, onVisibleChange, ...input }) {
  const [shown, setShown] = useValue(visible, defaultVisible, onVisibleChange);
  const Icon = shown ? EyeOpen : EyeClosed;
  return (
    <Field label={label} helper={helper} error={error} required={required}>
      <input type={shown ? 'text' : 'password'} aria-label={label} required={required} {...input} />
      <button type="button" aria-label="Show password" aria-pressed={shown} onClick={() => setShown(!shown)}>
        <Icon />
      </button>
    </Field>
  );
}
