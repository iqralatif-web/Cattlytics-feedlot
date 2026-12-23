import { useState } from 'react';
import {
  ActivityAlertItem, AnimalAlertItem, BarChart, CalvingItem, EmptyState, FilterDropdown, Icons as I, LatestActivityCard, PageHeader, PastureAlertItem, SummaryCard, TaskItem, TrackerTile, Widget, WorkerItem,
} from '../components';
import { CATTLE, FINANCES, GROUPS, LOCATIONS } from './data.js';

const tagsOf = (type, detail) => CATTLE.filter((c) => c.type === type && (!detail || c.detail === detail)).map((c) => c.earTag);
const pregnant = tagsOf('Cow', 'Pregnant');
const exposed = tagsOf('Cow', 'Exposed');
const open = tagsOf('Cow', 'Open');
const calves = tagsOf('Calf');
const steers = tagsOf('Steer');
const LATEST = [
  { title: 'Weight Measurement', meta: '2hr ago by John Doe', tags: steers.slice(0, 2), suggestion: 'Consider weighing these animals next' },
  { title: 'Pregnancy Check', meta: '4hr ago by Maria Lopez', tags: exposed.slice(0, 2), suggestion: 'Consider checking these animals next' },
  { title: 'Pasture Movement', meta: '6hr ago by Sam Reed', tags: calves.slice(0, 2), suggestion: 'Consider moving these animals next' },
];
const calving = (expected, last) => [
  { icon: I.FeedPlan, label: 'Breeding Method', value: 'Natural' },
  { icon: I.Scheduler, label: 'Expected Calving', value: expected },
  { icon: I.Calving, label: 'Last Calving', value: last },
];
const ALERTS = [
  { earTag: exposed[2], activity: 'Pregnancy Check', activityIcon: I.PregnancyCheck, fact: { icon: I.FeedPlan, label: 'Breeding', value: '26 Nov, 2026 | Natural' }, description: 'Pregnancy check is due.' },
  { earTag: calves[2], activity: 'Weaning', activityIcon: I.Weaning, fact: { icon: I.Calving, label: 'Born', value: '14 Jun, 2026' }, description: 'This calf is ready to wean.' },
];

export function Dashboard({ cattle, notify, soon, go }) {
  const [year, setYear] = useState('2026');
  const [alerts, setAlerts] = useState(ALERTS);
  const at = (location) => cattle.filter((c) => c.location === location).length;
  const close = (alert, message) => {
    setAlerts(alerts.filter((a) => a !== alert));
    notify(message);
  };
  return (
    <>
      <PageHeader title="Apollo Ranch" titleSize="Large" description="Welcome back. Here's what's happening on your ranch today." secondaryAction="Request a Widget" onSecondary={() => soon('Request a Widget')} primaryAction="Dashboard Settings" onPrimary={() => soon('Dashboard Settings')} />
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
        <Widget title="Activity Tracker" onViewAll={() => go('Activities')}>
          <div className="tpl-tiles">
            <TrackerTile tint="Blue" icon={I.Weaning} caption="Calves not weaned" value="28" />
            <TrackerTile tint="Purple" icon={I.Castration} caption="Bull calves not castrated" value="12" />
            <TrackerTile tint="Pink" icon={I.PregnancyCheck} caption="Pregnancy check required" value="20" />
            <TrackerTile tint="Yellow" icon={I.Activities} caption="No activity performed" value="30" />
          </div>
        </Widget>
        <Widget title="Cows Ready for Calving" onViewAll={() => go('Cattle')}>
          <CalvingItem earTag={pregnant[0]} priority="Medium" facts={calving('26 Dec, 2026', '08 Jan, 2026')} onOpen={() => go('Cattle')} />
          <CalvingItem earTag={pregnant[1]} priority="Low" facts={calving('14 Jan, 2027', '02 Feb, 2026')} onOpen={() => go('Cattle')} />
        </Widget>
        <Widget title="Pasture Rotation Alert" help="Pastures that are running out of forage" onViewAll={() => go('Locations')}>
          <PastureAlertItem name="Moorland Pasture" animals={`${at('Moorland Pasture')} Animals`} message="02 Grazing Days left" value="1,200 lbs" valueLabel="Forage Available" trend="8% less than yesterday" level="Urgent" />
          <PastureAlertItem name="Prairie Pasture" animals={`${at('Prairie Pasture')} Animals`} message="04 Grazing Days left" value="2,500 lbs" valueLabel="Forage Available" trend="5% less than yesterday" />
        </Widget>
        <Widget title="Animals to Keep an Eye On" onViewAll={() => go('Cattle')}>
          <AnimalAlertItem earTag={open[0]} note="Calving performed 1 day ago." />
          <AnimalAlertItem earTag={open[1]} note="Calving performed 1 day ago." />
          <AnimalAlertItem earTag={steers[2]} note="Weight measurement 2 days ago." />
        </Widget>
        <Widget title="Upcoming Tasks" onViewAll={() => go('Scheduler')}>
          {['24 Dec, 2026, 08:00', '27 Dec, 2026, 09:30'].map((when) => (
            <TaskItem key={when} title="Breed" assignee="Assigned to Ranch Owner" activity="Breeding" activityIcon={I.FeedPlan} facts={[{ icon: I.Scheduler, label: when }, { icon: I.Clock, label: '60m' }]} tags={open.slice(2, 4)} more={10} />
          ))}
        </Widget>
        <Widget title="Activity Alert" onViewAll={() => go('Activities')}>
          {alerts.map((a) => (
            <ActivityAlertItem key={a.earTag} {...a} onIgnore={() => close(a, `Alert for ${a.earTag} ignored.`)} onPerform={() => close(a, `${a.activity} recorded for ${a.earTag}.`)} />
          ))}
          {!alerts.length && <EmptyState title="No alerts" description="New activity alerts will show here." />}
        </Widget>
      </div>

      <div className="tpl-heading">
        <h2>Team and Finances</h2>
        <div><FilterDropdown placeholder="Year" options={Object.keys(FINANCES).reverse()} value={year} onChange={setYear} /></div>
      </div>
      <div className="tpl-thirds tpl-fill">
        <Widget title="Workers" onViewAll={() => go('Users')}>
          <WorkerItem initials="JD" name="John Doe" lastSeen="Active 2h ago" lastActivity="Last Activity | Weight Measurement | 2h ago" tags={steers.slice(0, 2)} more={10} />
          <WorkerItem initials="ML" name="Maria Lopez" lastSeen="Active 4h ago" lastActivity="Last Activity | Pregnancy Check | 4h ago" tags={exposed.slice(0, 2)} more={10} />
        </Widget>
        <div className="tpl-two">
          <BarChart key={year} title={`Finances ${year}`} series={['Income', 'Expenses']} max={25000} steps={5} format={(v) => (v ? `${v / 1000}k` : '0')} data={FINANCES[year]} />
        </div>
      </div>
    </>
  );
}
