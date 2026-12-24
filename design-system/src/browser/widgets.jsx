import { Header, Icons as I, KpiCard, LatestActivityCard, LocationCard, SegmentedControl, SummaryCard } from '../components';
import { CATTLE, GROUPS, LOCATIONS, PENS, PERIODS, TOPS } from '../templates/data.js';
import { filterCattle } from '../templates/filterCattle.js';
import { History } from '../templates/History.jsx';
import { ManageCattle } from '../templates/ManageCattle.jsx';
import { BLANK_TOP, TOP } from './screen.js';
import { ActivityAlerts, ActivityTracker, AnimalsToWatch, CattleByType, CowsReady, FeedUsage, Finances, KPIS, LATEST, PastureRotation, Rainfall, UpcomingTasks, useChartWidth, WeightChange, Workers } from '../templates/widgets.jsx';

const { gain, conversion, cost } = PERIODS.Month.metrics;
const COUNTS = {
  Animals: [I.Cattle, CATTLE.length],
  Activities: [I.Activities, '24'],
  Workers: [I.Users, '8'],
  Groups: [I.Groups, GROUPS.length],
  Locations: [I.Locations, LOCATIONS.length],
  'Daily gain': [I.WeightData, gain],
  'Feed conversion': [I.Ration, conversion],
  'Cost per lb gain': [I.Finances, cost],
};

function Fitted({ of: Chart }) {
  const [box, width] = useChartWidth();
  return <div ref={box}><Chart period="Month" width={width} /></div>;
}

// `line` widgets share a line with others when there is room. The rest take the container's full width.
const widget = (name, w, h, render, { names = [''], line = false } = {}) => ({
  name: `Widgets/${name}`,
  id: `widget-${name}`,
  category: 'Widgets',
  line,
  render,
  variants: names.map((v) => ({ name: v && `Show=${v}`, node: `${name} ${v}`, w, h })),
});

const OWN = [
  widget('Summary Card', 275, 68, ({ Show }) => <SummaryCard icon={COUNTS[Show][0]} value={COUNTS[Show][1]} label={Show} />, { names: Object.keys(COUNTS), line: true }),
  widget('KPI Card', 159, 72, ({ Show }) => {
    const [label, type, illustration] = KPIS.find((k) => k[0] === Show);
    return <div className="tpl-kpis" style={{ gridTemplateColumns: '1fr' }}><KpiCard illustration={illustration} value={filterCattle(CATTLE, { type }).length} label={label} /></div>;
  }, { names: KPIS.map((k) => k[0]), line: true }),
  widget('Latest Activity Card', 381, 200, ({ Show }) => <LatestActivityCard {...LATEST.find((a) => a.title === Show)} more={10} />, { names: LATEST.map((a) => a.title), line: true }),
  widget('Activity Tracker', 391, 300, () => <ActivityTracker />),
  widget('Cows Ready for Calving', 391, 300, () => <CowsReady />),
  widget('Pasture Rotation Alert', 391, 300, () => <PastureRotation />),
  widget('Animals to Keep an Eye On', 391, 300, () => <AnimalsToWatch />),
  widget('Upcoming Tasks', 391, 300, () => <UpcomingTasks />),
  widget('Activity Alert', 391, 300, () => <ActivityAlerts />),
  widget('Workers', 391, 300, () => <Workers />),
  widget('Finances', 590, 318, () => <Finances />),
  widget('Feed usage', 590, 318, () => <Fitted of={FeedUsage} />),
  widget('Weight change', 590, 318, () => <Fitted of={WeightChange} />),
  widget('Cattle by Type', 391, 300, () => <CattleByType />),
  widget('Rainfall', 1218, 317, () => <Rainfall period="Month" />),
];
const nothing = () => {};
// Parts of the ready-made screens that only their editable copies use. The list does not offer them.
const PARTS = [
  // The top bar. It has a place of its own above the containers.
  widget(TOP.slice('Widgets/'.length), 1264, 72, ({ Show }) => <Header {...(TOPS[Show] || BLANK_TOP)} count={2} initials="BC" name="Ben Carter" />, { names: ['Blank', ...Object.keys(TOPS)] }),
  widget('Heading', 1218, 32, ({ Show }) => <h2>{Show}</h2>, { names: ['Latest Activities', 'Needs Attention', 'Team and Finances', 'Pen Occupancy'] }),
  widget('Period', 1218, 48, () => <SegmentedControl options={Object.keys(PERIODS)} selected="Month" onChange={nothing} />),
  widget('Pen', 303, 140, ({ Show }) => {
    const { name, area, max } = PENS.find((p) => p.name === Show);
    const animals = CATTLE.filter((c) => c.location === name).length;
    return <LocationCard name={name} area={area} animals={`${animals} animals`} value={animals} max={max} capacity={`${max} capacity`} />;
  }, { names: PENS.map((p) => p.name), line: true }),
  widget('Cattle List', 1218, 760, () => <div className="cattle-list"><ManageCattle cattle={CATTLE} setCattle={nothing} notify={nothing} /></div>),
  widget('History List', 1218, 1200, () => <div className="history-list"><History /></div>),
];
const FROM_LIBRARY = { 'Data Display/Table/Default': false, 'Data Display/Chart/Area': false, 'Data Display/Location Card': true, 'Data Display/Inventory Card/Default': true };
const REPLACED = ['Data Display/Summary Card/Default', 'Data Display/KPI Card/Default', 'Data Display/Latest Activity Card/Default'];

// The templates' ready-made cards come first, then the library's own components.
export function partsOf(items) {
  const widgets = [...OWN, ...Object.entries(FROM_LIBRARY).map(([name, line]) => ({ ...items.find((o) => o.name === name), category: 'Widgets', line }))];
  const rest = items.filter((o) => !o.ref && !(o.name in FROM_LIBRARY));
  return {
    listed: [...widgets, ...rest.filter((o) => !REPLACED.includes(o.name))],
    byName: Object.fromEntries([...rest, ...widgets, ...PARTS].map((o) => [o.name, o])),
  };
}
