import { useState } from 'react';
import {
  Backdrop, BulkActionBar, Button, CattleCard, CheckboxField, Dropdown, EmptyState, FilterButton, FilterDrawer, FilterDropdown, Icons as I, InputSearch, InputText, KpiCard, Modal, PageHeader, Pagination, Table, UtilityButton, ViewSwitch,
} from '../components';
import { BREEDS, GROUPS, LOCATIONS, TYPE_ICONS } from './data.js';
import { filterCattle } from './filterCattle.js';

const PAGE_SIZE = 12;
const SEARCH_BY = { 'Ear Tag': 'earTag', Name: 'name', 'Electronic ID': 'electronicId' };
const COLUMNS = [
  { key: 'earTag', label: 'Cattle Eartag', width: 150, type: 'Tag' },
  { key: 'status', label: 'Status', width: 180, type: 'Status', detail: 'detail' },
  { key: 'name', label: 'Name', width: 110 },
  { key: 'type', label: 'Type', width: 180 },
  { key: 'breed', label: 'Breed', width: 130 },
  { key: 'weight', label: 'Cattle Weights', width: 150 },
  { key: 'electronicId', label: 'Electronic ID', width: 160 },
];
// The view boxes cut the empty edges off the icons, so the drawings are about the same height.
const art = (Icon, color, viewBox, style) => <Icon width={66} height={56} color={color} viewBox={viewBox} preserveAspectRatio="xMaxYMid meet" style={style} />;
const KPIS = [
  ['Total Animals', '', art(I.Cattle, '#e0e9c7', '0 3 24 18')],
  ['Bulls', 'Bull', art(I.Lots, '#e6dac5', '0.9 3.5 22.2 17')],
  ['Cows', 'Cow', art(I.Cow, '#cae8d0', '0.2 2.8 23.6 17.8')],
  ['Calves', 'Calf', art(I.Calving, '#c9e0e8', '1.1 3.5 21.8 17', { transform: 'scaleX(-1)' })],
  ['Repl. Heifers', 'Replacement Heifer', art(I.ReplacementHeifer, '#e3c4c4', '2 3 19.5 18')],
  ['Steers', 'Steer', art(I.Steer, '#e3c4e5', '5 3 14 18')],
  ['Pregnant Cows', 'Pregnant Cow', art(I.PregnantCows, '#c0c7e6', '3 5 18 14.4')],
];
const NONE = { type: '', location: '', group: '', breed: '', detail: '' };
const ANY = 'Any';

// Drawn from the reference picture, because the icon library has no sliders in a square. Sized and weighted to match Edit Line.
const ColumnsIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M4.75 4.75H19.25V19.25H4.75ZM9.25 7.5V12.5M9.25 16.3V16.8M14.75 7.2V7.7M14.75 11.5V16.5" />
    <circle cx="9.25" cy="14.4" r="1.9" />
    <circle cx="14.75" cy="9.6" r="1.9" />
  </svg>
);

// A dropdown whose first option clears it.
const Choice = ({ as: Component, clear, options, value, onChange, ...props }) => (
  <Component options={[clear, ...options]} value={value} onChange={(v) => onChange(v === clear ? '' : v)} {...props} />
);

function AddAnimal({ cattle, onClose, onAdd }) {
  const [form, setForm] = useState({ earTag: '', type: 'Cow', breed: BREEDS[0], location: LOCATIONS[0] });
  const [error, setError] = useState('');
  const set = (key) => (value) => setForm({ ...form, [key]: value });
  const save = () => {
    const earTag = form.earTag.trim();
    if (!earTag) return setError('Enter an ear tag');
    if (cattle.some((c) => c.earTag.toLowerCase() === earTag.toLowerCase())) return setError('This ear tag is already in use');
    onAdd({ ...form, earTag });
  };
  return (
    <Backdrop label="Add Animal" onClose={onClose}>
      <Modal type="Form" title="Add Animal" secondaryAction="Cancel" onSecondary={onClose} primaryAction="Add Animal" onPrimary={save}>
        <InputText label="Ear Tag" required placeholder="Enter ear tag" value={form.earTag} error={error} onChange={(e) => { setError(''); set('earTag')(e.target.value); }} />
        <Dropdown label="Type" options={KPIS.slice(1, 6).map(([, type]) => type)} value={form.type} onChange={set('type')} />
        <Dropdown label="Breed" options={BREEDS} value={form.breed} onChange={set('breed')} />
        <Dropdown label="Location" options={LOCATIONS} value={form.location} onChange={set('location')} />
      </Modal>
    </Backdrop>
  );
}

function ChooseAction({ count, onClose, onRun }) {
  const [action, setAction] = useState('Add Activity');
  const [location, setLocation] = useState(LOCATIONS[0]);
  return (
    <Backdrop label="Choose Action" onClose={onClose}>
      <Modal type="Form" title="Choose Action" secondaryAction="Cancel" onSecondary={onClose} primaryAction="Continue" onPrimary={() => onRun(action, location)} alert={action === 'Delete' ? `This deletes ${count} of your cattle from the list.` : undefined}>
        <Dropdown label="Action" options={['Add Activity', 'Move to Location', 'Delete']} value={action} onChange={setAction} />
        {action === 'Move to Location' && <Dropdown label="Location" options={LOCATIONS} value={location} onChange={setLocation} />}
      </Modal>
    </Backdrop>
  );
}

export function ManageCattle({ cattle, setCattle, notify, soon }) {
  const [query, setQuery] = useState('');
  const [searchBy, setSearchBy] = useState('Ear Tag');
  const [filters, setFilters] = useState(NONE);
  const [draft, setDraft] = useState(null);
  const [view, setView] = useState('Right');
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState([]);
  const [hidden, setHidden] = useState([]);
  const [choosing, setChoosing] = useState(false);
  const [dialog, setDialog] = useState(null);

  // Every change to what is listed goes back to the first page.
  const filter = (change) => { setFilters({ ...filters, ...change }); setPage(1); };
  const clear = () => { setQuery(''); filter(NONE); };

  const found = filterCattle(cattle, { ...filters, query, field: SEARCH_BY[searchBy] });
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = found.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map((c) => ({ ...c, weight: c.pounds ? `${c.pounds} LBS` : 'N/A' }));
  const onPage = rows.map((r) => r.id);
  const columns = COLUMNS.filter((c) => !hidden.includes(c.key));
  const count = (type) => filterCattle(cattle, { type }).length;

  const add = (animal) => {
    setCattle([{ status: 'Active', detail: '', name: 'N/A', electronicId: 'N/A', group: '', ...animal, id: Math.max(0, ...cattle.map((c) => c.id)) + 1 }, ...cattle]);
    clear();
    setDialog(null);
    notify(`${animal.earTag} added.`);
  };
  const run = (action, location) => {
    const chosen = `${picked.length} cattle`;
    if (action === 'Delete') setCattle(cattle.filter((c) => !picked.includes(c.id)));
    if (action === 'Move to Location') setCattle(cattle.map((c) => (picked.includes(c.id) ? { ...c, location } : c)));
    notify({ Delete: `${chosen} deleted.`, 'Move to Location': `${chosen} moved to ${location}.`, 'Add Activity': `Activity added for ${chosen}.` }[action]);
    setPicked([]);
    setDialog(null);
  };

  return (
    <>
      <PageHeader title="Manage Cattle" titleSize="Large" description="Open an animal to view its details. Add animals one by one or as a whole herd." secondaryAction="Add Whole Herd" onSecondary={() => soon('Add Whole Herd')} primaryAction="Add Animal" onPrimary={() => setDialog('add')} />
      <div className="tpl-kpis">
        {KPIS.map(([label, type, illustration]) => <KpiCard key={label} illustration={illustration} value={count(type)} label={label} aria-pressed={filters.type === type} onClick={() => filter({ type })} />)}
      </div>
      <div className="tpl-panel">
        <div className="tpl-toolbar">
          <div className="tpl-search"><InputSearch placeholder={`Search by ${searchBy}`} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} /></div>
          <div><FilterDropdown placeholder="Search by" options={Object.keys(SEARCH_BY)} value={searchBy} onChange={(v) => { setSearchBy(v); setPage(1); }} /></div>
          <div className="is-wide"><Choice as={FilterDropdown} clear="All locations" placeholder="Select location" options={LOCATIONS} value={filters.location} onChange={(location) => filter({ location })} /></div>
          <div className="is-wide"><Choice as={FilterDropdown} clear="All groups" placeholder="Select group" options={GROUPS} value={filters.group} onChange={(group) => filter({ group })} /></div>
          <span />
          <ViewSwitch selected={view} onChange={setView} />
          <div className="tpl-columns" onKeyDown={(e) => e.key === 'Escape' && setChoosing(false)} onBlur={(e) => e.currentTarget.contains(e.relatedTarget) || setChoosing(false)}>
            <Button type="Secondary" size="Medium" icon={ColumnsIcon} aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>Columns ({columns.length})</Button>
            {choosing && (
              <div tabIndex={-1} role="group" aria-label="Columns">
                {COLUMNS.slice(1).map((c) => <CheckboxField key={c.key} label={c.label} checked={!hidden.includes(c.key)} onChange={(e) => setHidden(e.target.checked ? hidden.filter((k) => k !== c.key) : [...hidden, c.key])} />)}
              </div>
            )}
          </div>
          <Button type="Secondary" size="Medium" icon={I.EditLine} onClick={() => soon('Edit')}>Edit</Button>
          <FilterButton state={filters.breed || filters.detail ? 'Applied' : 'Default'} onClick={() => setDraft(filters)} />
        </div>
        {!rows.length ? (
          <div className="tpl-empty"><EmptyState title="No cattle found" description="Try another search or clear the filters." /><UtilityButton icon={I.Close} onClick={clear}>Clear search and filters</UtilityButton></div>
        ) : view === 'Right' ? (
          <Table label="Cattle" columns={columns} rows={rows} selected={picked.filter((id) => onPage.includes(id))} onSelect={(ids) => setPicked([...picked.filter((id) => !onPage.includes(id)), ...ids])} onOpen={(row) => soon(`The page for ${row.earTag}`)} />
        ) : (
          <div className="tpl-cards">
            {rows.map((c) => <CattleCard key={c.id} earTag={c.earTag} type={c.type} typeIcon={TYPE_ICONS[c.type]} status={c.status} detail={c.detail} selected={picked.includes(c.id)} onSelect={(on) => setPicked(on ? [...picked, c.id] : picked.filter((id) => id !== c.id))} />)}
          </div>
        )}
      </div>
      <div className="tpl-pages">
        <p>Showing page {current} of {pages}, {found.length} animals total</p>
        <Pagination count={pages} page={current} onChange={setPage} />
      </div>
      <div className="tpl-bulk">
        <BulkActionBar countLabel={`${picked.length}/${found.length} Animals Selected`} onSelectAll={() => setPicked(found.map((c) => c.id))} onDeselectAll={() => setPicked([])} icon={I.Clock} action="Choose Action" onAction={() => (picked.length ? setDialog('action') : notify('Select at least one animal first.', 'Warning'))} />
      </div>

      {draft && (
        <Backdrop label="Filters" onClose={() => setDraft(null)}>
          <FilterDrawer onClose={() => setDraft(null)} onClear={() => setDraft({ ...draft, breed: '', detail: '' })} onApply={() => { filter(draft); setDraft(null); }}>
            <Choice as={Dropdown} clear={ANY} label="Breed" placeholder={ANY} options={BREEDS} value={draft.breed} onChange={(breed) => setDraft({ ...draft, breed })} />
            <Choice as={Dropdown} clear={ANY} label="Breeding Status" placeholder={ANY} options={['Open', 'Exposed', 'Pregnant']} value={draft.detail} onChange={(detail) => setDraft({ ...draft, detail })} />
          </FilterDrawer>
        </Backdrop>
      )}
      {dialog === 'add' && <AddAnimal cattle={cattle} onClose={() => setDialog(null)} onAdd={add} />}
      {dialog === 'action' && <ChooseAction count={picked.length} onClose={() => setDialog(null)} onRun={run} />}
    </>
  );
}
