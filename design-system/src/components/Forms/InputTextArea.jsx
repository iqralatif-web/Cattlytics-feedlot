import { Field } from './Field.jsx';

export function InputTextArea({ label, helper, error, required, ...input }) {
  return (
    <Field as="label" className="is-area" label={label} helper={helper} error={error} required={required}>
      <textarea required={required} {...input} />
    </Field>
  );
}
