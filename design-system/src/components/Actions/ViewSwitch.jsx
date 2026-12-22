import { GridView, List } from '../Icons';
import { useValue } from '../shared.jsx';

// Selected: Left (grid) or Right (list).
export function ViewSwitch({ selected, defaultSelected = 'Left', onChange }) {
  const [current, select] = useValue(selected, defaultSelected, onChange);
  return (
    <div className="cl-view-switch" role="group" aria-label="View">
      <button type="button" aria-label="Grid view" aria-pressed={current === 'Left'} onClick={() => select('Left')}><GridView size={16} /></button>
      <button type="button" aria-label="List view" aria-pressed={current === 'Right'} onClick={() => select('Right')}><List size={20} /></button>
    </div>
  );
}
