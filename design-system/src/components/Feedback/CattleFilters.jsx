import { useState } from 'react';
import { IconButton } from '../Actions/IconButton.jsx';
import { ChoicePill } from '../Forms/ChoicePill.jsx';
import { Dropdown } from '../Forms/Dropdown.jsx';
import { Close, Tick } from '../Icons';
import { FilterDrawer } from './FilterDrawer.jsx';

const COLORS = { White: '#ffffff', Black: '#000000', Blue: '#0000f5', Green: '#377e22', Brown: '#983430', Pink: '#f5c3cb', Purple: '#75147c', Red: '#ea3323', Yellow: '#f9d94b', Orange: '#f2a93b', Tan: '#877459' };
const LIGHT = ['White', 'Pink', 'Yellow', 'Orange'];
const GROUPS = {
  statuses: ['Status', ['Active', 'Dead', 'Sold', 'Reference']],
  locks: ['Lock Status', ['Locked', 'Unlocked']],
  types: ['Type', ['Bull', 'Cow', 'Calf', 'Replacement Heifer', 'Steer', 'Feeder Heifer']],
  withdrawals: ['Withdrawal', ['In Withdrawal', 'Not In Withdrawal']],
};
const ANY = 'Any';

export const TAG_COLORS = Object.keys(COLORS);
// What the panel starts with and goes back to. An empty choice means any.
export const CATTLE_FILTERS = { colors: [], breed: '', statuses: ['Active'], locks: [], types: [], withdrawals: [], vaccine: '' };

// Choices are kept here until Apply hands them over.
export function CattleFilters({ defaultValue = CATTLE_FILTERS, breeds, vaccines, onApply, onClose }) {
  const [value, setValue] = useState(defaultValue);
  const set = (key, next) => setValue({ ...value, [key]: next });
  const toggle = (key, name) => ({
    checked: value[key].includes(name),
    onChange: (e) => set(key, e.target.checked ? [...value[key], name] : value[key].filter((o) => o !== name)),
  });
  const choice = (key, label, options) => (
    <Dropdown label={label} placeholder={`Select ${key}`} options={[ANY, ...options]} value={value[key]} onChange={(o) => set(key, o === ANY ? '' : o)} />
  );
  const pills = (key) => {
    const [label, options] = GROUPS[key];
    return (
      <fieldset>
        <legend>{label}</legend>
        {options.map((name) => <ChoicePill key={name} label={name} {...toggle(key, name)} />)}
      </fieldset>
    );
  };
  return (
    <FilterDrawer className="cl-cattle-filters" clearLabel="Reset Filters" onClear={() => setValue(CATTLE_FILTERS)} onApply={() => onApply?.(value)} onClose={onClose}>
      <fieldset className="cl-tag-colors">
        <legend>Tag Color</legend>
        {TAG_COLORS.map((name) => (
          <label key={name} title={name} className={LIGHT.includes(name) ? 'is-light' : undefined} style={{ background: COLORS[name] }}>
            <input type="checkbox" aria-label={name} {...toggle('colors', name)} />
            <Tick size={14} />
          </label>
        ))}
        <IconButton type="Soft" icon={Close} label="Clear tag colors" onClick={() => set('colors', [])} />
      </fieldset>
      {choice('breed', 'Breed', breeds)}
      {pills('statuses')}
      {pills('locks')}
      {pills('types')}
      {pills('withdrawals')}
      {choice('vaccine', 'Vaccinated With', vaccines)}
    </FilterDrawer>
  );
}
