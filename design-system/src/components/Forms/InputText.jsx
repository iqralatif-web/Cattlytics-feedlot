import { Field } from './Field.jsx';

// Filled, Focused, Error and Disabled follow from value, focus, error and disabled. Pass state to force the Focused look.
export function InputText({ label, helper, error, required, unit, state, disabled, ...input }) {
  return (
    <Field as="label" label={label} helper={helper} error={error} required={required} state={disabled ? 'Disabled' : state}>
      <input required={required} disabled={disabled} aria-invalid={error ? true : undefined} {...input} />
      {unit && <span className="cl-field-unit">{unit}</span>}
    </Field>
  );
}
