import { Filter, FilterApplied } from '../Icons';

// State: Default or Applied.
export function FilterButton({ state = 'Default', ...props }) {
  const Icon = state === 'Applied' ? FilterApplied : Filter;
  return (
    <button type="button" className="cl-filter-button" aria-label={state === 'Applied' ? 'Filters, applied' : 'Filters'} {...props}>
      <Icon size={27.8} />
    </button>
  );
}
