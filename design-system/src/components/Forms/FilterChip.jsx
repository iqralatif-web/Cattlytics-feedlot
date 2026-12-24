import { useValue } from '../shared.jsx';

export function FilterChip({ label, selected, defaultSelected = false, onChange, ...props }) {
  const [on, setOn] = useValue(selected, defaultSelected, onChange);
  return (
    <button type="button" className="cl-filter-chip" aria-pressed={on} onClick={() => setOn(!on)} {...props}>
      {label}
    </button>
  );
}
