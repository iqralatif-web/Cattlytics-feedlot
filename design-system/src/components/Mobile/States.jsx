import { Spinner } from '../States/Spinner.jsx';
import { MobileButton } from './Actions.jsx';
import importing from './images/importing.png';
import noActivities from './images/no-activities.png';
import noCattle from './images/no-cattle.png';
import noSchedule from './images/no-schedule.png';

const EMPTY = { Activities: [noActivities, 'No activities added yet'], Schedule: [noSchedule, 'Nothing scheduled yet'], Cattle: [noCattle, 'No cows added yet', '+ Add Cow'] };

// Content: Activities, Schedule, Cattle.
export function MobileEmptyCard({ content = 'Activities', onAction }) {
  const [image, message, action] = EMPTY[content];
  return (
    <div className="cl-m-empty">
      <img src={image} alt="" height="71" />
      <p>{message}</p>
      {action && <MobileButton type="Outline" size="Small" onClick={onAction}>{action}</MobileButton>}
    </div>
  );
}

export function MobileImporting({ message = 'Please wait while your file is imported.', status = 'Importing...' }) {
  return (
    <div className="cl-m-importing" role="status">
      <img src={importing} alt="" width="248" />
      <p>{message}</p>
      <b><Spinner label="" />{status}</b>
    </div>
  );
}
