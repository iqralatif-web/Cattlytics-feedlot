import { Search } from '../Icons';

export function InputSearch({ placeholder = 'Search', ...props }) {
  return (
    <label className="cl-search">
      <Search size={16} />
      <input type="search" aria-label={placeholder} placeholder={placeholder} {...props} />
    </label>
  );
}
