export function SectionLabel({ label, required, ...props }) {
  return (
    <span className="cl-section-label" {...props}>
      {label}
      {required && <i>*</i>}
    </span>
  );
}
