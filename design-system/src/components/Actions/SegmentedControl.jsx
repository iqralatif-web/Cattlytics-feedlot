import { useValue } from '../shared.jsx';

export function SegmentedControl({ options = ['Day', 'Week', 'Month'], selected, defaultSelected = options[0], onChange, label = 'Period' }) {
  const [current, select] = useValue(selected, defaultSelected, onChange);
  return (
    <div className="cl-segmented" role="group" aria-label={label} style={{ '--count': options.length, '--at': options.indexOf(current) }}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === current} onClick={() => select(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}
