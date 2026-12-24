import { FilterDrawer } from '../Feedback/FilterDrawer.jsx';
import { EarTags } from './Badges.jsx';
import { HistoryDetails } from './HistoryRow.jsx';

// The side panel that View details opens. Put it in a Backdrop to show it over a page.
// `details` and `log` are lists of { label, value }. `log` says who recorded and changed the activity.
export function ActivityDetails({ activity: { title, category, tags = [], more, details = [], log = [] }, onClose }) {
  return (
    <FilterDrawer title={title} onClose={onClose}>
      {tags.length > 0 && <EarTags tags={tags} more={more} />}
      <HistoryDetails items={[...(category ? [{ label: 'Category', value: category }] : []), ...details]} />
      {log.length > 0 && <HistoryDetails items={log} />}
    </FilterDrawer>
  );
}
