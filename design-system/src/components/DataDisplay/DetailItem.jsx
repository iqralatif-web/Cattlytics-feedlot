export function DetailItem({ label, value }) {
  return (
    <dl className="cl-detail">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </dl>
  );
}
