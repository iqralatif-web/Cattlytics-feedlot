import { useState } from 'react';
import { ActivityTimeline, Backdrop, EarTags, EmptyState, FilterButton, FilterDrawer, FilterDropdown, HistoryDetails, Icons as I, InputDate, InputSearch, Pagination, UtilityButton } from '../components';
import { TYPE_ICONS } from './data.js';
import { filterHistory, groupSimilar, NO_HISTORY_FILTERS } from './filterHistory.js';
import { ACTIVITIES, HISTORY, USERS } from './history.js';
import { Choice } from './ManageCattle.jsx';

const TYPES = Object.keys(TYPE_ICONS).filter((type) => type !== 'Pregnant Cow');
const PAGE_SIZE = 10;
const nothing = () => {};

function DateFilter({ dates, onClose, onApply }) {
  const [range, setRange] = useState(dates);
  return (
    <Backdrop label="Filters" onClose={onClose}>
      <FilterDrawer onClose={onClose} onClear={() => setRange(NO_HISTORY_FILTERS.dates)} onApply={() => onApply(range)}>
        <InputDate type="Range" label="Activity date" value={range} onChange={setRange} />
      </FilterDrawer>
    </Backdrop>
  );
}

function ActivityDetails({ activity: { title, category, tags, more, details, log }, onClose }) {
  return (
    <Backdrop label={title} onClose={onClose}>
      <FilterDrawer title={title} onClose={onClose}>
        <EarTags tags={tags} more={more} />
        <HistoryDetails items={[{ label: 'Category', value: category }, ...details]} />
        <HistoryDetails items={log} />
      </FilterDrawer>
    </Backdrop>
  );
}

export function History() {
  const [filters, setFilters] = useState(NO_HISTORY_FILTERS);
  const [filtering, setFiltering] = useState(false);
  const [page, setPage] = useState(1);
  const [viewed, setViewed] = useState(null);
  // Every change to what is listed goes back to the first page.
  const change = (next) => {
    setFilters(next);
    setPage(1);
  };
  const set = (key) => (value) => change({ ...filters, [key]: value });
  const found = filterHistory(HISTORY, filters).flatMap((m) => m.activities);
  const groups = groupSimilar(found);
  const pages = Math.ceil(groups.length / PAGE_SIZE);
  return (
    <>
      <div className="tpl-panel">
        <div className="tpl-toolbar">
          <div className="tpl-search"><InputSearch placeholder="Search by Ear Tag" value={filters.query} onChange={(e) => set('query')(e.target.value)} /></div>
          <div className="is-wide"><Choice as={FilterDropdown} clear="All animals" placeholder="Select animals" options={TYPES} value={filters.type} onChange={set('type')} /></div>
          <div className="is-wide"><Choice as={FilterDropdown} clear="All activities" placeholder="Select activities" options={ACTIVITIES} value={filters.activity} onChange={set('activity')} /></div>
          <div className="is-wide"><Choice as={FilterDropdown} clear="All users" placeholder="Select users" options={USERS} value={filters.user} onChange={set('user')} /></div>
          <span />
          <FilterButton state={filters.dates.some(Boolean) ? 'Applied' : 'Default'} onClick={() => setFiltering(true)} />
        </div>
        {!found.length && <div className="tpl-empty"><EmptyState title="No activities found" description="Try another search or clear the filters." /><UtilityButton icon={I.Close} onClick={() => change(NO_HISTORY_FILTERS)}>Clear search and filters</UtilityButton></div>}
        {found.length > 0 && (
          <>
            <div className="tpl-timeline"><ActivityTimeline key={page} activities={groups.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)} selected={viewed?.id} onView={setViewed} onHistory={nothing} onEdit={nothing} /></div>
            <div className="tpl-pages">
              <p>Showing page {page} of {pages}, {found.length} activities total</p>
              <Pagination count={pages} page={page} onChange={setPage} />
            </div>
          </>
        )}
      </div>
      {viewed && <ActivityDetails activity={viewed} onClose={() => setViewed(null)} />}
      {filtering && <DateFilter dates={filters.dates} onClose={() => setFiltering(false)} onApply={(dates) => { set('dates')(dates); setFiltering(false); }} />}
    </>
  );
}
