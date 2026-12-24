import { Icons as I, LatestActivityCard, SummaryCard } from '../components';
import { GROUPS, LOCATIONS } from './data.js';
import { ActivityAlerts, ActivityTracker, AnimalsToWatch, CowsReady, Finances, LATEST, PastureRotation, UpcomingTasks, Workers } from './widgets.jsx';

export function Dashboard({ cattle, notify, go }) {
  return (
    <>
      <div className="tpl-stats">
        <SummaryCard icon={I.Cattle} value={cattle.length} label="Animals" />
        <SummaryCard icon={I.Activities} value="24" label="Activities" />
        <SummaryCard icon={I.Users} value="8" label="Workers" />
        <SummaryCard icon={I.Groups} value={GROUPS.length} label="Groups" />
        <SummaryCard icon={I.Locations} value={LOCATIONS.length} label="Locations" />
      </div>

      <h2>Latest Activities</h2>
      <div className="tpl-thirds">
        {LATEST.map((a) => <LatestActivityCard key={a.title} {...a} more={10} />)}
      </div>

      <h2>Needs Attention</h2>
      <div className="tpl-thirds">
        <ActivityTracker onViewAll={() => go('Activities')} />
        <CowsReady onViewAll={() => go('Cattle')} />
        <PastureRotation cattle={cattle} onViewAll={() => go('Locations')} />
        <AnimalsToWatch onViewAll={() => go('Cattle')} />
        <UpcomingTasks onViewAll={() => go('Scheduler')} />
        <ActivityAlerts notify={notify} onViewAll={() => go('Activities')} />
      </div>

      <h2>Team and Finances</h2>
      <div className="tpl-thirds tpl-fill">
        <Workers onViewAll={() => go('Users')} />
        <div className="tpl-two"><Finances /></div>
      </div>
    </>
  );
}
