import { useLayoutEffect, useRef, useState } from 'react';
import {
  ActivityAlertItem, AnimalAlertItem, BarChart, CalvingItem, DonutChart, EmptyState, FilterDropdown, Icons as I, LineChart, LineRangeChart, PastureAlertItem, StackedBarChart, TaskItem, TrackerTile, Widget, WorkerItem,
} from '../components';
import { CATTLE, FINANCES, PERIODS } from './data.js';

// The cards of the screen templates. The page builder in src/browser offers the same ones.

const tagsOf = (type, detail) => CATTLE.filter((c) => c.type === type && (!detail || c.detail === detail)).map((c) => c.earTag);
const pregnant = tagsOf('Cow', 'Pregnant');
const exposed = tagsOf('Cow', 'Exposed');
const open = tagsOf('Cow', 'Open');
const calves = tagsOf('Calf');
const steers = tagsOf('Steer');
export const LATEST = [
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

export const ActivityTracker = ({ onViewAll }) => (
  <Widget title="Activity Tracker" onViewAll={onViewAll}>
    <div className="tpl-tiles">
      <TrackerTile tint="Blue" icon={I.Weaning} caption="Calves not weaned" value="28" />
      <TrackerTile tint="Purple" icon={I.Castration} caption="Bull calves not castrated" value="12" />
      <TrackerTile tint="Pink" icon={I.PregnancyCheck} caption="Pregnancy check required" value="20" />
      <TrackerTile tint="Yellow" icon={I.Activities} caption="No activity performed" value="30" />
    </div>
  </Widget>
);

export const CowsReady = ({ onViewAll }) => (
  <Widget title="Cows Ready for Calving" onViewAll={onViewAll}>
    <CalvingItem earTag={pregnant[0]} priority="Medium" facts={calving('26 Dec, 2026', '08 Jan, 2026')} onOpen={onViewAll} />
    <CalvingItem earTag={pregnant[1]} priority="Low" facts={calving('14 Jan, 2027', '02 Feb, 2026')} onOpen={onViewAll} />
  </Widget>
);

export function PastureRotation({ cattle = CATTLE, onViewAll }) {
  const at = (location) => cattle.filter((c) => c.location === location).length;
  return (
    <Widget title="Pasture Rotation Alert" help="Pastures that are running out of forage" onViewAll={onViewAll}>
      <PastureAlertItem name="Moorland Pasture" animals={`${at('Moorland Pasture')} Animals`} message="02 Grazing Days left" value="1,200 lbs" valueLabel="Forage Available" trend="8% less than yesterday" level="Urgent" />
      <PastureAlertItem name="Prairie Pasture" animals={`${at('Prairie Pasture')} Animals`} message="04 Grazing Days left" value="2,500 lbs" valueLabel="Forage Available" trend="5% less than yesterday" />
    </Widget>
  );
}

export const AnimalsToWatch = ({ onViewAll }) => (
  <Widget title="Animals to Keep an Eye On" onViewAll={onViewAll}>
    <AnimalAlertItem earTag={open[0]} note="Calving performed 1 day ago." />
    <AnimalAlertItem earTag={open[1]} note="Calving performed 1 day ago." />
    <AnimalAlertItem earTag={steers[2]} note="Weight measurement 2 days ago." />
  </Widget>
);

export const UpcomingTasks = ({ onViewAll }) => (
  <Widget title="Upcoming Tasks" onViewAll={onViewAll}>
    {['24 Dec, 2026, 08:00', '27 Dec, 2026, 09:30'].map((when) => (
      <TaskItem key={when} title="Breed" assignee="Assigned to Ranch Owner" activity="Breeding" activityIcon={I.FeedPlan} facts={[{ icon: I.Scheduler, label: when }, { icon: I.Clock, label: '60m' }]} tags={open.slice(2, 4)} more={10} />
    ))}
  </Widget>
);

export function ActivityAlerts({ notify, onViewAll }) {
  const [alerts, setAlerts] = useState(ALERTS);
  const close = (alert, message) => {
    setAlerts(alerts.filter((a) => a !== alert));
    notify(message);
  };
  return (
    <Widget title="Activity Alert" onViewAll={onViewAll}>
      {alerts.map((a) => (
        <ActivityAlertItem key={a.earTag} {...a} onIgnore={() => close(a, `Alert for ${a.earTag} ignored.`)} onPerform={() => close(a, `${a.activity} recorded for ${a.earTag}.`)} />
      ))}
      {!alerts.length && <EmptyState title="No alerts" description="New activity alerts will show here." />}
    </Widget>
  );
}

export const Workers = ({ onViewAll }) => (
  <Widget title="Workers" onViewAll={onViewAll}>
    <WorkerItem initials="JD" name="John Doe" lastSeen="Active 2h ago" lastActivity="Last Activity | Weight Measurement | 2h ago" tags={steers.slice(0, 2)} more={10} />
    <WorkerItem initials="ML" name="Maria Lopez" lastSeen="Active 4h ago" lastActivity="Last Activity | Pregnancy Check | 4h ago" tags={exposed.slice(0, 2)} more={10} />
  </Widget>
);

export function Finances() {
  const [year, setYear] = useState('2026');
  return (
    <BarChart title={`Finances ${year}`} series={['Income', 'Expenses']} max={25000} steps={5} format={(v) => (v ? `${v / 1000}k` : '0')} data={FINANCES[year]}>
      <div className="tpl-year"><FilterDropdown placeholder="Year" options={Object.keys(FINANCES).reverse()} value={year} onChange={setYear} /></div>
    </BarChart>
  );
}

const thousands = (v) => (v ? `${v / 1000}k` : '0');
const signed = (v) => `${v > 0 ? '+' : ''}${+v.toFixed(1)}`;
const labelsOf = (period) => PERIODS[period].feed.data.map((o) => o.label);

// The charts are drawn at their card's width, a tenth smaller than in the library.
export function useChartWidth() {
  const row = useRef(null);
  const [width, setWidth] = useState(300);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => setWidth((row.current.firstElementChild.clientWidth - 24) * 1.1));
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);
  return [row, width];
}

export const FeedUsage = ({ period, width }) => {
  const { feed } = PERIODS[period];
  return <StackedBarChart width={width} title="Feed usage (lbs)" series={['Hay', 'Silage', 'Grain']} data={feed.data} max={feed.max} step={feed.step} format={thousands} />;
};

export const WeightChange = ({ period, width }) => {
  const { values, selected } = PERIODS[period].change;
  return <LineRangeChart width={width} title="Weight change against target (lbs)" labels={labelsOf(period)} values={values} selected={selected} change={signed(values[selected + 1] - values[selected])} min={-8} max={12} step={4} />;
};

export function CattleByType({ cattle = CATTLE, onViewAll }) {
  const types = Object.entries(Object.groupBy(cattle, (c) => c.type)).map(([type, list]) => ({ label: `${type} (${list.length})`, value: list.length })).sort((a, b) => b.value - a.value);
  return (
    <Widget title="Cattle by Type" onViewAll={onViewAll}>
      <div className="tpl-center"><DonutChart items={types} /></div>
    </Widget>
  );
}

export function Rainfall({ period }) {
  const { rain } = PERIODS[period];
  const labels = labelsOf(period);
  return <LineChart title="Rainfall" value={`${rain.reduce((sum, v) => sum + v, 0)} mm in total`} data={rain.map((value, i) => ({ label: labels[i], value }))} />;
}

// The view boxes cut the empty edges off the icons, so the drawings are about the same height.
const art = (Icon, color, viewBox, style) => <Icon width={45} height={38} color={color} viewBox={viewBox} preserveAspectRatio="xMaxYMid meet" style={style} />;
export const KPIS = [
  ['Total Animals', '', art(I.Cattle, '#e0e9c7', '0 3 24 18')],
  ['Bulls', 'Bull', art(I.Lots, '#e6dac5', '0.9 3.5 22.2 17')],
  ['Cows', 'Cow', art(I.Cow, '#cae8d0', '0.2 2.8 23.6 17.8')],
  ['Calves', 'Calf', art(I.Calving, '#c9e0e8', '1.1 3.5 21.8 17', { transform: 'scaleX(-1)' })],
  ['Repl. Heifers', 'Replacement Heifer', art(I.ReplacementHeifer, '#e3c4c4', '2 3 19.5 18')],
  ['Steers', 'Steer', art(I.Steer, '#e3c4e5', '5 3 14 18')],
  ['Pregnant Cows', 'Pregnant Cow', art(I.PregnantCows, '#c0c7e6', '3 5 18 14.4')],
];
