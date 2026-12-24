export function Radio(props) {
  return <input type="radio" className="cl-radio" {...props} />;
}

export function RadioField({ title, description, ...props }) {
  return (
    <label className="cl-radio-field">
      <Radio {...props} />
      <span>
        <b>{title}</b>
        {description && <small>{description}</small>}
      </span>
    </label>
  );
}

export function RadioCard({ label, ...props }) {
  return (
    <label className="cl-radio-card">
      <Radio {...props} />
      <span>{label}</span>
    </label>
  );
}
