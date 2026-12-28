import { useState } from 'react';
import * as C from '../components';
import * as I from '../components/Icons';
import { BREEDS, VACCINES } from '../templates/data.js';
import { TOPS } from '../templates/data.js';
import { HISTORY } from '../templates/history.js';
import { SampleChatbot } from '../templates/SampleChatbot.jsx';

const EAR_TAGS = ['Ear-7546', 'Ear-1986', 'Ear-1765'];
const dark = (Icon) => <Icon color="#1B1C1E" />;
const FACTS = [
  { icon: I.FeedPlan, label: 'Breeding Method', value: 'Method 1' },
  { icon: dark(I.Scheduler), label: 'Expected Calving', value: '26 Dec, 2021' },
  { icon: dark(I.Scheduler), label: 'Last Calving', value: '26 Aug, 2021' },
];
const COLUMNS = [
  { key: 'tag', label: 'Ear Tag', width: 165, type: 'Tag' },
  { key: 'type', label: 'Type', width: 169 },
  { key: 'age', label: 'Age', width: 119 },
  { key: 'weight', label: 'Weight', width: 148.5 },
  { key: 'pasture', label: 'Pasture', width: 148.5 },
  { key: 'status', label: 'Status', width: 200, type: 'Status', detail: 'pregnancy' },
  { key: 'group', label: 'Group', width: 160 },
];
const COW = { tag: 'A-1024', type: 'Cow', age: '2 years', weight: '550 kgs', pasture: 'North field', status: 'Active', pregnancy: 'Pregnant', group: 'Heifers' };
const OPTIONS = ['Option one', 'Option two', 'Option three', 'Option four'];
const LOCATIONS = ['Location one', 'Location two', 'Location three', 'Location four', 'Location five'];
const BUILDINGS = [['A', 30, 25], ['B', 20, 17], ['C', 17, 14], ['D', 14, 12], ['E', 38, 32]].map(([name, kg, value]) => ({ label: `Building ${name} | ${kg} Kg`, value }));
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
const WEIGHTS = [42, 46, 39, 44, 51, 48, 51, 46, 48, 45, 46, 42, 45, 39, 43, 35, 40, 35, 42, 39, 46, 41, 49, 46, 51, 48, 58, 46, 51, 48, 54, 46, 51, 48, 48, 43, 56, 51, 54, 44, 49, 45, 56, 51, 63, 51, 56, 51, 68, 62, 67, 60, 54, 48, 58, 72, 88, 82, 86, 78, 83, 79, 84, 76, 82, 77, 80, 76, 83, 78, 84, 76];
const FEED = [['Mon', 800, 1250, 2400], ['Tue', 1100, 900, 1650], ['Wed', 600, 750, 1550], ['Thu', 1450, 700, 1150], ['Fri', 950, 1750, 1600], ['Sat', 600, 1000, 1950], ['Sun', 1350, 1650, 1750]].map(([label, ...values]) => ({ label, values }));
const NOTICE = { title: 'Notification title', earTag: 'A-1024', time: '2h ago', message: 'What happened and which animal or task it concerns.' };
const pastureAlert = (level, message) => (
  <C.PastureAlertItem level={level} name="Prairie Pasture" animals="50 Animals" message={message} value="2,500 lbs" valueLabel="Forage Available" trend="5% less than yesterday" />
);
const location = { name: 'North field', area: '12 acres', animals: '56 animals', value: 160, max: 285, capacity: '100 capacity' };
const cattle = { earTag: 'A-1024', type: 'Heifer', typeIcon: I.Yearling, status: 'Active', detail: 'Pregnant' };
const step = { step: 'STEP 01', icon: I.RanchManagement, title: 'Step title', description: 'What this step sets up and why it matters.', summary: 'Ranch Added', action: 'Add' };
const RANCHES = ['Mexico Yard', 'Texas Farm'].map((name) => ({ name, organization: 'cattle.example.com' }));
const ORGANIZATIONS = ['dairy.example.com', 'cattle.example.com', 'poultry.example.com'];

function Ranch(props) {
  const [current, setCurrent] = useState(RANCHES[1]);
  return <C.RanchSwitcher ranches={RANCHES} current={current} onChange={setCurrent} {...props} />;
}

// Closes what it shows, then brings it back so its entrance can be seen again.
function Reopen({ children }) {
  const [open, setOpen] = useState(true);
  const close = () => {
    setOpen(false);
    setTimeout(() => setOpen(true), 700);
  };
  return <div style={{ visibility: open ? undefined : 'hidden' }} key={open}>{children(close)}</div>;
}

function Timeline() {
  const [viewed, setViewed] = useState(null);
  const close = () => setViewed(null);
  return (
    <>
      <C.ActivityTimeline activities={HISTORY[0].activities.slice(0, 3)} selected={viewed?.id} onView={setViewed} onHistory={() => {}} onEdit={() => {}} />
      {viewed && <C.Backdrop label={viewed.title} onClose={close}><C.ActivityDetails activity={viewed} onClose={close} /></C.Backdrop>}
    </>
  );
}

function Uncontrolled({ of: Component, on, children, ...props }) {
  const [state, setState] = useState(on);
  return <Component {...props} {...children(state, () => setState(!state))} />;
}

const filled = (v) => ({ Default: {}, Filled: { defaultValue: 'Value' }, Focused: { defaultValue: 'Value', state: 'Focused' }, Error: { defaultValue: 'Value', error: 'Error message' }, Disabled: { defaultValue: 'Value', disabled: true } })[v.State];
const TAG_TEXT = { 'Priority High': 'High', 'Priority Low': 'Low', 'Trend Down': '12%', Count: '120' };
const CARD_TITLES = { Ready: 'Ready records', Duplicate: 'Duplicate records', Failed: 'Failed records' };

const demo = (file, name, render) => ({ file: `src/components/${file}.jsx`, name, render });

const mobile = (file, name, render) => demo(`Mobile/${file}`, `Mobile${name}`, render);
const entry = <C.MobileHistoryEntry day="23" weekday="Sun" title="Pasture Movement" lines={['Moved to: North field', 'Animal count: 20']} />;

// A card whose check can be ticked.
function Selectable({ selected, children }) {
  const [on, setOn] = useState(selected);
  return children({ selected: on, onSelect: (next) => setOn(next ? 'Yes' : 'No') });
}

// One entry per Figma component: its source file, its export and the Figma example for a variant.
export const DEMOS = {
  'Foundations/Logo/Default': demo('Foundations/Logo', 'Logo', () => <C.Logo />),

  'Navigation/Sidebar': demo('Navigation/Sidebar', 'Sidebar', (v) => <C.Sidebar defaultState={v.State} />),
  'Navigation/Sidebar/Item': demo('Navigation/Sidebar', 'SidebarItem', (v) => <C.SidebarItem label="Dashboard" icon={I.Dashboard} layout={v.Layout} state={v.State} />),
  'Navigation/Header': demo('Navigation/Header', 'Header', (v) => <C.Header {...TOPS['Manage Cattle']} defaultState={v.State} count={2} initials="AJ" name="Alex Johnson" />),
  'Navigation/Page Header': demo('Navigation/PageHeader', 'PageHeader', (v) => <C.PageHeader titleSize={v.Title} title="Page title" description="Short description of the page" primaryAction="Save" secondaryAction="Cancel" />),
  'Navigation/Bulk Action Bar/Default': demo('Navigation/BulkActionBar', 'BulkActionBar', () => <C.BulkActionBar countLabel="Cattle selected: 04" action="Select Activity" icon={I.Activities} />),
  'Navigation/Header/Notification Button': demo('Navigation/Header', 'NotificationButton', (v) => <C.NotificationButton state={v.State} count={v.State === 'Default' ? undefined : 2} />),
  'Navigation/Header/Profile': demo('Navigation/Header', 'Profile', () => <C.Profile initials="AJ" name="Alex Johnson" />),
  'Navigation/Tabs/Item': demo('Navigation/Tabs', 'TabItem', (v) => <C.TabItem label="Tab label" state={v.State} />),
  'Navigation/Tabs/Default': demo('Navigation/Tabs', 'Tabs', () => <C.Tabs items={['Overview', 'Activities', 'Health', 'Notes']} aria-label="Sections" />),
  'Navigation/Breadcrumb/Default': demo('Navigation/Breadcrumb', 'Breadcrumb', () => <C.Breadcrumb parent="Manage Cattle" current="Add Animal" />),
  'Navigation/Pagination/Item': demo('Navigation/Pagination', 'PaginationItem', (v) => <C.PaginationItem label="1" state={v.State} />),
  'Navigation/Pagination/Default': demo('Navigation/Pagination', 'Pagination', () => <C.Pagination count={10} />),
  'Navigation/Stepper/Item': demo('Navigation/Stepper', 'StepperItem', (v) => <C.StepperItem label="Step label" state={v.State} />),
  'Navigation/Stepper/Default': demo('Navigation/Stepper', 'Stepper', () => <C.Stepper steps={['Upload', 'Map fields', 'Review']} />),

  'Navigation/Header/Ranch Switcher': demo('Navigation/RanchSwitcher', 'RanchSwitcher', (v) => <Ranch defaultOpen={v.State === 'Open'} />),
  'Navigation/Header/Ranch Option': demo('Navigation/RanchSwitcher', 'RanchOption', (v) => <C.RanchOption name="Texas Farm" organization="cattle.example.com" selected={v.State === 'Selected'} highlighted={v.State === 'Highlighted'} />),
  'Actions/Button': demo('Actions/Button', 'Button', (v) => <C.Button type={v.Type} size={v.Size} state={v.State}>Button</C.Button>),
  'Actions/Utility Button': demo('Actions/UtilityButton', 'UtilityButton', (v) => <C.UtilityButton state={v.State}>Back</C.UtilityButton>),
  'Actions/Text Link': demo('Actions/TextLink', 'TextLink', (v) => <C.TextLink type={v.Type} underline={v.Underline === 'Yes'}>Text link</C.TextLink>),
  'Actions/Icon Button': demo('Actions/IconButton', 'IconButton', (v) => <C.IconButton type={v.Type} icon={I.Edit} label="Edit" />),
  'Actions/Segmented Control': demo('Actions/SegmentedControl', 'SegmentedControl', (v) => <C.SegmentedControl defaultSelected={v.Selected} />),
  'Actions/View Switch': demo('Actions/ViewSwitch', 'ViewSwitch', (v) => <C.ViewSwitch defaultSelected={v.Selected} />),
  'Actions/Filter Button': demo('Actions/FilterButton', 'FilterButton', (v) => <C.FilterButton state={v.State} />),
  'Actions/Sort Control': demo('Actions/Sort', 'SortControl', (v) => <Uncontrolled of={C.SortControl} on={v.State === 'Selected'} label="Eartag">{(on, onClick) => ({ state: on ? 'Selected' : 'Default', onClick })}</Uncontrolled>),
  'Actions/Sort Order/Default': demo('Actions/Sort', 'SortOrder', () => <C.SortOrder label="A-Z" />),

  'Forms/Input/Text': demo('Forms/InputText', 'InputText', (v) => <C.InputText label="Field label" placeholder="Placeholder" {...filled(v)} />),
  'Forms/Input/Date': demo('Forms/InputDate', 'InputDate', (v) => (v.Type === 'Range' ? <C.InputDate type="Range" label="Date range" /> : <C.InputDate label="Date" defaultValue="2024-12-08" />)),
  'Forms/Input/Password': demo('Forms/InputPassword', 'InputPassword', (v) => <C.InputPassword defaultVisible={v.Password === 'Visible'} defaultValue="Password" autoComplete="off" />),
  'Forms/Input/Text Area': demo('Forms/InputTextArea', 'InputTextArea', (v) => <C.InputTextArea label="Notes" placeholder="Add a note" defaultValue={v.State === 'Filled' ? 'Note text' : ''} />),
  'Forms/Input/Compact': demo('Forms/InputCompact', 'InputCompact', (v) => <C.InputCompact aria-label="Value" placeholder="Placeholder" defaultValue={v.State === 'Filled' ? 'Value' : ''} />),
  'Forms/Input/Search': demo('Forms/InputSearch', 'InputSearch', () => <C.InputSearch />),
  'Forms/Section Label/Default': demo('Forms/SectionLabel', 'SectionLabel', () => <C.SectionLabel label="Section label" required />),
  'Forms/Dropdown': demo('Forms/Dropdown', 'Dropdown', (v) => <C.Dropdown label="Field label" options={OPTIONS} defaultValue={v.State === 'Default' ? '' : 'Selected value'} error={v.State === 'Error' ? 'Error message' : undefined} disabled={v.State === 'Disabled'} />),
  'Forms/Dropdown/Multi-select': demo('Forms/MultiSelect', 'MultiSelect', () => <C.MultiSelect label="Field label" options={['Angus', 'Hereford', 'Option one', 'Option two', 'Option three', 'Option four']} defaultValue={['Angus', 'Hereford', 'Option one', 'Option two', 'Option three']} />),
  'Forms/Dropdown/Filter': demo('Forms/FilterDropdown', 'FilterDropdown', (v) => <C.FilterDropdown options={LOCATIONS} placeholder="Select location" defaultOpen={v.State === 'Open'} defaultValue={v.State === 'Filled' ? 'Demo Pasture' : ''} />),
  'Forms/Dropdown/Filter Option': demo('Forms/FilterDropdown', 'FilterOption', (v) => <C.FilterOption label="Option" state={v.State} />),
  'Forms/Dropdown/Option': demo('Forms/Menu', 'Option', (v) => <C.Option label="Option" selected={v.Selected === 'Yes'} />),
  'Forms/Dropdown/Menu': demo('Forms/Menu', 'Menu', () => <C.Menu>{OPTIONS.map((o) => <C.Option key={o} label={o} />)}</C.Menu>),
  'Forms/Dropdown/Menu Item': demo('Forms/ProfileMenu', 'MenuItem', (v) => <C.Menu role="menu" aria-label="Menu" style={{ boxShadow: 'none', borderRadius: 0 }}><C.MenuItem icon={I.User} label="Menu item" type={v.Type} highlighted={v.State === 'Highlighted'} /></C.Menu>),
  'Forms/Dropdown/Profile Menu': demo('Forms/ProfileMenu', 'ProfileMenu', () => <C.ProfileMenu />),
  'Forms/File Upload/Default': demo('Forms/FileUpload', 'FileUpload', () => <C.FileUpload title="Drag and drop your file here" supportedFiles="Files Supported: XLSX, CSV" accept=".xlsx,.csv" />),
  'Forms/Checkbox': demo('Forms/Checkbox', 'Checkbox', (v) => <C.Checkbox shape={v.Shape} defaultChecked={v.Checked === 'Yes'} aria-label="Checkbox" />),
  'Forms/Checkbox/Field': demo('Forms/Checkbox', 'CheckboxField', (v) => <C.CheckboxField label="Checkbox label" defaultChecked={v.Checked === 'Yes'} />),
  'Forms/Toggle': demo('Forms/Toggle', 'Toggle', (v) => <C.Toggle defaultChecked={v.On === 'Yes'} aria-label="Toggle" />),
  'Forms/Radio': demo('Forms/Radio', 'Radio', (v) => <C.Radio defaultChecked={v.Selected === 'Yes'} aria-label="Radio" />),
  'Forms/Radio/Field': demo('Forms/Radio', 'RadioField', (v) => <C.RadioField title="Option title" description="Option description" defaultChecked={v.Selected === 'Yes'} />),
  'Forms/Radio/Card': demo('Forms/Radio', 'RadioCard', (v) => <C.RadioCard label="Option title" defaultChecked={v.Selected === 'Yes'} />),
  'Forms/Choice Pill': demo('Forms/ChoicePill', 'ChoicePill', (v) => <C.ChoicePill label="Option" defaultChecked={v.State === 'Selected'} disabled={v.State === 'Disabled'} />),
  'Forms/Filter Chip': demo('Forms/FilterChip', 'FilterChip', (v) => <C.FilterChip label="Filter" defaultSelected={v.Selected === 'Yes'} />),
  'Forms/Range Slider/Default': demo('Forms/RangeSlider', 'RangeSlider', () => <C.RangeSlider defaultValue={[20, 66]} />),

  'Data Display/Status Badge': demo('DataDisplay/Badges', 'StatusBadge', (v) => <C.StatusBadge status={v.Status} />),
  'Data Display/Tag': demo('DataDisplay/Badges', 'Tag', (v) => <C.Tag type={v.Type}>{TAG_TEXT[v.Type]}</C.Tag>),
  'Data Display/Chip': demo('DataDisplay/Badges', 'Chip', (v) => <C.Chip type={v.Type} surface={v.Surface} icon={<I.Age color="#3B3C3F" />}>{{ Icon: '2 years', 'Ear Tag': 'A-1024', Overflow: '+10' }[v.Type]}</C.Chip>),
  'Data Display/Fact Chip': demo('DataDisplay/Badges', 'FactChip', (v) => <C.FactChip surface={v.Surface} icon={I.Scheduler} label="Label" value="Value" />),
  'Data Display/Detail Item/Default': demo('DataDisplay/DetailItem', 'DetailItem', () => <C.DetailItem label="Label" value="Value" />),
  'Data Display/Table/Default': demo('DataDisplay/Table', 'Table', () => <C.Table label="Cattle" columns={COLUMNS} rows={[1, 2, 3, 4, 5].map((id) => ({ ...COW, id }))} />),
  'Data Display/Table/Row': demo('DataDisplay/Table', 'TableRow', (v) => <C.TableRow columns={COLUMNS} row={COW} style={v.Style} />),
  'Data Display/Table/Header Cell': demo('DataDisplay/Table', 'TableHeaderCell', () => <C.TableHeaderCell label="Column" />),
  'Data Display/Table/Cell': demo('DataDisplay/Table', 'TableCell', (v) => <C.TableCell type={v.Type} value={/Text|Tag|Status/.test(v.Type) && 'Value'} detail={v.Type === 'Status' && 'Pregnant'} label={v.Type} />),
  'Data Display/Cattle Card': demo('DataDisplay/Cards', 'CattleCard', (v) => <C.CattleCard {...cattle} defaultSelected={v.State === 'Selected'} locked={v.State === 'Locked'} />),
  'Data Display/Summary Card/Default': demo('DataDisplay/Cards', 'SummaryCard', () => <C.SummaryCard icon={I.Income} value="$300,000" label="Total Income" />),
  'Data Display/Activity Card': demo('DataDisplay/Cards', 'ActivityCard', (v) => <C.ActivityCard icon={I.Scales} title="Activity title" description="What this activity records and when to use it." tags={['Health', 'Breeding']} state={v.State} lockedMessage="Unavailable in current plan" />),
  'Data Display/User Card/Default': demo('DataDisplay/Cards', 'UserCard', () => <C.UserCard initials="AJ" name="Alex Johnson" role="Ranch hand" />),
  'Data Display/Location Card': demo('DataDisplay/Cards', 'LocationCard', (v) => <C.LocationCard {...location} state={v.State} />),
  'Data Display/Progress Bar': demo('DataDisplay/ProgressBar', 'ProgressBar', (v) => <C.ProgressBar tone={v.Tone} value={v.Tone === 'Warning' ? 250 : 160} max={285} current="56 animals" capacity="100 capacity" />),
  'Data Display/Import Status Card': demo('DataDisplay/Cards', 'ImportStatusCard', (v) => <Uncontrolled of={C.ImportStatusCard} on={v.Selected === 'Yes'} status={v.Status} count="24" title={CARD_TITLES[v.Status]} description="Short explanation of this group.">{(selected, onClick) => ({ selected, onClick })}</Uncontrolled>),
  'Data Display/KPI Card/Default': demo('DataDisplay/Cards', 'KpiCard', () => <C.KpiCard value="477" label="Total Animals" />),
  'Data Display/Set-up Step Card': demo('DataDisplay/Cards', 'SetupStepCard', (v) => <C.SetupStepCard {...step} status={v.Status} />),
  'Data Display/Activity Timeline': demo('DataDisplay/ActivityTimeline', 'ActivityTimeline', () => <Timeline />),
  'Data Display/Activity Timeline/Item': demo('DataDisplay/ActivityTimeline', 'ActivityTimelineItem', (v) => <ol className="cl-timeline"><C.ActivityTimelineItem activity={HISTORY[0].activities[1]} color={v.Color} selected={v.State === 'Hover'} onView={() => {}} onHistory={() => {}} onEdit={() => {}} /></ol>),
  'Data Display/Activity Timeline/Details Panel': demo('DataDisplay/ActivityDetails', 'ActivityDetails', () => <Reopen>{(close) => <C.ActivityDetails activity={HISTORY[0].activities[1]} onClose={close} />}</Reopen>),
  'Data Display/History Row': demo('DataDisplay/HistoryRow', 'HistoryRow', (v) => <C.HistoryRow {...HISTORY[0].activities[0]} defaultExpanded={v.Expanded === 'Yes'} onHistory={() => {}} onEdit={() => {}} />),
  'Data Display/History Accordion': demo('DataDisplay/HistoryAccordion', 'HistoryAccordion', (v) => <C.HistoryAccordion title={HISTORY[0].title} activities={HISTORY[0].activities.slice(0, 4)} defaultExpanded={v.Open !== 'None'} defaultOpen={v.Open === 'Activity' ? HISTORY[0].activities[1].id : undefined} onHistory={() => {}} onEdit={() => {}} />),
  'Data Display/Widget/Default': demo('DataDisplay/Widget', 'Widget', () => <C.Widget title="Widget title" help="Help">{[1, 2].map((i) => <div key={i}>{pastureAlert('Warning', '04 Grazing Days left')}</div>)}</C.Widget>),
  'Data Display/Latest Activity Card/Default': demo('DataDisplay/LatestActivityCard', 'LatestActivityCard', () => <C.LatestActivityCard title="Activity Name" meta="2hr ago by John Doe" tags={EAR_TAGS} more={10} suggestion="Consider doing [Activity Name] on these animals" />),
  'Data Display/Tracker Tile': demo('DataDisplay/Cards', 'TrackerTile', (v) => <C.TrackerTile tint={v.Tint} icon={I.Castration} caption="Caption" value="100" />),
  'Data Display/Widget/Calving Item': demo('DataDisplay/Widget', 'CalvingItem', (v) => <C.CalvingItem priority={v.Priority} earTag="Ear-7546798" facts={FACTS} />),
  'Data Display/Widget/Pasture Alert Item': demo('DataDisplay/Widget', 'PastureAlertItem', (v) => pastureAlert(v.Level, v.Level === 'Urgent' ? 'Perform Pasture Movement Now' : '04 Grazing Days left')),
  'Data Display/Widget/Task Item': demo('DataDisplay/Widget', 'TaskItem', () => <C.TaskItem title="Breed" assignee="Assigned to Ranch Owner" activity="Breeding" activityIcon={I.FeedPlan} facts={[{ icon: dark(I.Scheduler), label: '01 Jan, 2024, 08:00:00' }, { icon: I.Clock, label: '60m' }]} tags={EAR_TAGS} more={10} />),
  'Data Display/Widget/Activity Alert Item': demo('DataDisplay/Widget', 'ActivityAlertItem', () => <C.ActivityAlertItem earTag="Ear-76546" activity="Pregnancy Check" activityIcon={I.PregnancyCheck} fact={{ icon: I.FeedPlan, label: 'Breeding', value: '26 Aug, 2021 | Natural' }} description="Alert detail" />),
  'Data Display/Widget/Worker Item': demo('DataDisplay/Widget', 'WorkerItem', () => <C.WorkerItem initials="JD" name="John Doe" lastSeen="Active 2d ago" lastActivity="Last Activity | Weight Measurement | 2d ago" tags={EAR_TAGS} more={10} />),
  'Data Display/Widget/Animal Alert Item': demo('DataDisplay/Widget', 'AnimalAlertItem', () => <C.AnimalAlertItem earTag="Ear-76546" note="Calving performed 1 day ago." />),
  'Data Display/Chart/Line': demo('DataDisplay/LineChart', 'LineChart', () => <C.LineChart title="Weekly Average" value="5.6 mm / day" period="Daily" location="All Locations" />),
  'Data Display/Metric Tile/Default': demo('DataDisplay/Cards', 'MetricTile', () => <C.MetricTile label="Metric" value="550 kgs" />),
  'Data Display/Chart/Bar': demo('DataDisplay/BarChart', 'BarChart', () => <C.BarChart title="Chart title" series={['Income', 'Expenses']} max={20000} format={(v) => (v ? `${v / 1000}k` : '0')} data={[['Jan', 9000, 6000], ['Feb', 13000, 8000], ['Mar', 11000, 12000], ['Apr', 16000, 7000], ['May', 14000, 9500], ['Jun', 18000, 11000]].map(([label, ...values]) => ({ label, values }))} />),
  'Data Display/Chart/Donut': demo('DataDisplay/DonutChart', 'DonutChart', () => <C.DonutChart items={BUILDINGS} />),
  'Data Display/Chart/Line Range': demo('DataDisplay/LineRangeChart', 'LineRangeChart', () => <C.LineRangeChart title="Monthly weight change" change="+4" labels={MONTHS} values={[-4, -1.8, -0.8, -1.8, 0, 4, -1.3, 2.5, 6.8]} selected={4} min={-8} max={12} step={4} />),
  'Data Display/Chart/Area': demo('DataDisplay/AreaChart', 'AreaChart', () => <C.AreaChart title="Average weight" labels={MONTHS.slice(0, 6)} values={WEIGHTS} highlight={53} />),
  'Data Display/Chart/Stacked Bar': demo('DataDisplay/StackedBarChart', 'StackedBarChart', () => <C.StackedBarChart title="Feed usage" series={['Hay', 'Silage', 'Grain']} max={5000} step={1000} format={(v) => (v ? `${v / 1000}k` : '0')} data={FEED} />),
  'Data Display/Inventory Card/Default': demo('DataDisplay/Cards', 'InventoryCard', () => <C.InventoryCard name="Silage" facts={[{ label: 'Total Quantity', value: '100 kg' }, { label: 'Last Purchased', value: '11 Jan, 2025' }, { label: 'Purchased by', value: 'John Doe' }]} items={BUILDINGS} />),
  'Data Display/Calendar/Event': demo('DataDisplay/Calendar', 'CalendarEvent', (v) => <C.CalendarEvent type={v.Type} label="Event name" />),
  'Data Display/Calendar/Day': demo('DataDisplay/Calendar', 'CalendarDay', (v) => <C.CalendarDay day="12" today={v.Today === 'Yes'} events={['Green', 'Orange', 'Blue', 'Blue', 'Blue'].map((type) => ({ type, label: 'Event name' }))} />),
  'Data Display/Chat/Bubble': demo('DataDisplay/Chat', 'ChatBubble', () => <C.ChatBubble>Message text</C.ChatBubble>),
  'Data Display/Chat/AI Chatbot': demo('DataDisplay/AiChatbot', 'AiChatbot', (v) => v.State === 'Closed' ? <C.ChatbotButton /> : <SampleChatbot defaultOpen defaultQuestion="Which animals are pregnant?" />),
  'Data Display/Chat/Input': demo('DataDisplay/Chat', 'ChatInput', () => <C.ChatInput />),

  'Feedback/Modal/Add Ranch': demo('Feedback/AddRanch', 'AddRanch', () => <C.AddRanch organizations={ORGANIZATIONS} defaultOrganization={ORGANIZATIONS[1]} />),
  'Feedback/Modal': demo('Feedback/Modal', 'Modal', (v) => (
    <Reopen>
      {(close) => ({
        Confirm: <C.Modal title="Confirm action?" secondaryAction="No" primaryAction="Yes" onPrimary={close} onSecondary={close}>Are you sure you want to continue?</C.Modal>,
        Success: <C.Modal type="Success" title="You've successfully subscribed!" primaryAction="Continue" onPrimary={close}>Your subscription has been activated successfully.</C.Modal>,
        Loading: <C.Modal type="Loading" title="Importing data..." fileName="File02.xls" fileSize="245 KB" status="Importing...">This can take a few seconds, please wait.</C.Modal>,
        Import: <C.Modal type="Import" title="Import animals to Cattlytics?" alert="04 duplicate records have also been found." secondaryAction="Back to edit" primaryAction="Import with duplicates" onPrimary={close} onSecondary={close}>Are you sure you want to import all records?</C.Modal>,
        Form: <C.Modal type="Form" title="Form title" secondaryAction="Cancel" primaryAction="Save" onPrimary={close} onSecondary={close}><C.InputText label="Field label" placeholder="Placeholder" /><C.Dropdown label="Field label" options={OPTIONS} /></C.Modal>,
      })[v.Type]}
    </Reopen>
  )),
  'Feedback/Recommendation Popover/Default': demo('Feedback/RecommendationPopover', 'RecommendationPopover', () => <Reopen>{(close) => <C.RecommendationPopover title="Recommendation title" primaryAction="Continue" secondaryAction="Not now" onPrimary={close} onSecondary={close}>Why this is suggested and what will happen.</C.RecommendationPopover>}</Reopen>),
  'Feedback/Inline Alert/Default': demo('Feedback/InlineAlert', 'InlineAlert', () => <C.InlineAlert>04 duplicate records have also been found.</C.InlineAlert>),
  'Feedback/Backdrop/Default': demo('Feedback/Backdrop', 'Backdrop', () => <C.Backdrop />),
  'Feedback/Filter Drawer/Default': demo('Feedback/FilterDrawer', 'FilterDrawer', () => (
    <Reopen>
      {(close) => (
        <C.FilterDrawer onClose={close} onApply={close} onClear={close}>
          {['Type', 'Pasture', 'Group'].map((label) => <C.Dropdown key={label} label={label} options={OPTIONS} />)}
          <div><C.SectionLabel label="Age (months)" /><div style={{ width: 300, marginTop: 12 }}><C.RangeSlider label="Age" defaultValue={[20, 66]} /></div></div>
        </C.FilterDrawer>
      )}
    </Reopen>
  )),
  'Feedback/Filter Drawer/Cattle': demo('Feedback/CattleFilters', 'CattleFilters', () => <Reopen>{(close) => <C.CattleFilters breeds={BREEDS} vaccines={VACCINES} onApply={close} onClose={close} />}</Reopen>),
  'Feedback/Notification Panel/Default': demo('Feedback/NotificationPanel', 'NotificationPanel', () => <C.NotificationPanel today={[1, 2].map((id) => ({ ...NOTICE, id, state: 'Unread' }))} earlier={[3, 4].map((id) => ({ ...NOTICE, id }))} />),
  'Feedback/Notification Panel/Item': demo('Feedback/NotificationPanel', 'NotificationItem', (v) => <C.NotificationItem {...NOTICE} state={v.State} />),
  'Feedback/Trial Banner/Default': demo('Feedback/TrialBanner', 'TrialBanner', () => <Reopen>{(close) => <C.TrialBanner onClose={close}>Your trial ends in 7 days.</C.TrialBanner>}</Reopen>),
  'Feedback/Toast': demo('Feedback/Toast', 'Toast', (v) => <C.Toast type={v.Type}>Message text</C.Toast>),
  'Feedback/Tooltip/Default': demo('Feedback/Tooltip', 'Tooltip', () => <C.Tooltip text="Tooltip text" />),

  'States/Empty State/Default': demo('States/EmptyState', 'EmptyState', () => <C.EmptyState title="No Records Available" description="Explain why the list is empty and what to do next." />),
  'States/Locked State/Default': demo('States/LockedState', 'LockedState', () => <C.LockedState message="You don't have access to this feature in your current subscription tier. Upgrade to use it in Cattlytics." secondaryAction="Watch Video Tutorial" primaryAction="View Subscription Plan" />),
  'States/Spinner/Default': demo('States/Spinner', 'Spinner', () => <C.Spinner />),

  'Mobile/Navigation/Status Bar': mobile('Navigation', 'StatusBar', () => <C.MobileStatusBar />),
  'Mobile/Navigation/Home Indicator': mobile('Navigation', 'HomeIndicator', () => <C.MobileHomeIndicator />),
  'Mobile/Navigation/Header': mobile('Navigation', 'Header', (v) => <C.MobileHeader type={v.Type} />),
  'Mobile/Navigation/Tabs': mobile('Navigation', 'Tabs', (v) => <C.MobileTabs key={v.Count} items={{ 2: ['Summary', 'History'], 3: ['Details', 'Animals', 'Containers'], 4: ['Details', 'Timeline', 'AI Chat', 'Pedigree'] }[v.Count]} />),
  'Mobile/Navigation/Tabs/Item': mobile('Navigation', 'TabItem', (v) => <C.MobileTabItem label="Tab label" state={v.State} />),
  'Mobile/Navigation/Bottom Navigation': mobile('Navigation', 'BottomNavigation', (v) => <C.MobileBottomNavigation key={v.Active} defaultActive={v.Active} badge="10" />),
  'Mobile/Navigation/Bottom Navigation/Item': mobile('Navigation', 'BottomNavigationItem', (v) => <C.MobileBottomNavigationItem label="Label" state={v.State} />),
  'Mobile/Icons/Cow Filled': { file: 'src/components/Mobile/icons.jsx', name: 'MobileCowFilled', render: () => <C.MobileCowFilled color="#1F9A63" /> },
  'Mobile/Navigation/Menu Item': mobile('Navigation', 'MenuItem', (v) => <C.MobileMenuItem type={v.Type} label={v.Type === 'Sign Out' ? 'Sign Out' : 'Menu item'} />),
  'Mobile/Navigation/Section Pill': mobile('Navigation', 'SectionPill', (v) => <C.MobileSectionPill label="Section" state={v.State} />),
  'Mobile/Navigation/Period Pill': mobile('Navigation', 'PeriodPill', (v) => <C.MobilePeriodPill label="6 Months" state={v.State} />),
  'Mobile/Navigation/Stepper/Item': mobile('Navigation', 'StepperItem', (v) => <C.MobileStepperItem number="02" state={v.State} />),
  'Mobile/Navigation/Stepper': mobile('Navigation', 'Stepper', () => <C.MobileStepper />),

  'Mobile/Actions/Button': mobile('Actions', 'Button', (v) => <C.MobileButton type={v.Type} size={v.Size}>Button label</C.MobileButton>),
  'Mobile/Actions/Sync Button': mobile('Actions', 'SyncButton', () => <C.MobileSyncButton />),
  'Mobile/Actions/Floating Button': mobile('Actions', 'FloatingButton', () => <C.MobileFloatingButton>Add Group</C.MobileFloatingButton>),
  'Mobile/Actions/Text Link': mobile('Actions', 'TextLink', () => <C.MobileTextLink />),
  'Mobile/Actions/Social Button': mobile('Actions', 'SocialButton', (v) => <C.MobileSocialButton provider={v.Provider} />),
  'Mobile/Actions/Assistant Button': mobile('Actions', 'AssistantButton', () => <C.MobileAssistantButton />),
  'Mobile/Actions/Bottom Actions': mobile('Actions', 'BottomActions', (v) => <C.MobileBottomActions type={v.Type} action={v.Type === 'One Button' ? 'Add Record' : 'Save'} />),
  'Mobile/Actions/Selection Bar': mobile('Actions', 'SelectionBar', (v) => <C.MobileSelectionBar type={v.Type} />),

  'Mobile/Forms/Input': mobile('Forms', 'Input', (v) => <C.MobileInput key={v.Type + v.State} type={v.Type} options={['30 minutes', '60 minutes', '90 minutes']} required defaultValue={v.State === 'Filled' ? { Text: 'Testing ATY 015', Select: '60 minutes', Date: '23 Oct, 2023', Unit: '400', Password: 'password' }[v.Type] : ''} />),
  'Mobile/Forms/Text Area': mobile('Forms', 'TextArea', () => <C.MobileTextArea defaultValue="Lorem ipsum" />),
  'Mobile/Forms/Search': mobile('Forms', 'Search', (v) => <C.MobileSearch background={v.Background} />),
  'Mobile/Forms/Radio Card': mobile('Forms', 'RadioCard', (v) => <C.MobileRadioCard key={v.Selected} label="Option title" defaultChecked={v.Selected === 'Yes'} />),
  'Mobile/Forms/Selection Check': mobile('Forms', 'SelectionCheck', (v) => <C.MobileSelectionCheck key={v.Selected} defaultChecked={v.Selected === 'Yes'} />),
  'Mobile/Forms/Toggle Row': mobile('Forms', 'ToggleRow', (v) => <C.MobileToggleRow key={v.On} label="Show individual weights" defaultChecked={v.On === 'Yes'} />),
  'Mobile/Forms/File Upload': mobile('Forms', 'FileUpload', () => <C.MobileFileUpload />),
  'Mobile/Forms/Weight Row': mobile('Forms', 'WeightRow', () => <C.MobileWeightRow tag="EAR-1234567" defaultValue="400" />),

  'Mobile/Data Display/Info Chip': mobile('DataDisplay', 'InfoChip', () => <C.MobileInfoChip>100 acres</C.MobileInfoChip>),
  'Mobile/Data Display/Status Chip': mobile('DataDisplay', 'StatusChip', (v) => <C.MobileStatusChip status={v.Status} detail="Reference" />),
  'Mobile/Data Display/Ear Tag': mobile('DataDisplay', 'EarTag', () => <C.MobileEarTag>EAR-1234567</C.MobileEarTag>),
  'Mobile/Data Display/Count Chip': mobile('DataDisplay', 'CountChip', (v) => <C.MobileCountChip tone={v.Tone}>+13</C.MobileCountChip>),
  'Mobile/Data Display/Section Header': mobile('DataDisplay', 'SectionHeader', () => <C.MobileSectionHeader title="Section title" />),
  'Mobile/Data Display/Animal Card': mobile('DataDisplay', 'AnimalCard', (v) => <Selectable key={v.Selected} selected={v.Selected}>{(props) => <C.MobileAnimalCard tag="2839123247654327" detail="Pregnant" {...props} />}</Selectable>),
  'Mobile/Data Display/Location Card': mobile('DataDisplay', 'LocationCard', () => <C.MobileLocationCard name="North field" area="100 acres" capacity="138/200" fill={55} />),
  'Mobile/Data Display/Group Card': mobile('DataDisplay', 'GroupCard', () => <C.MobileGroupCard name="Fresh Group" initials="FG" animals="120 Animals" />),
  'Mobile/Data Display/Plan Card': mobile('DataDisplay', 'PlanCard', () => <C.MobilePlanCard name="Cow Plan" animals="20" />),
  'Mobile/Data Display/Finance Card': mobile('DataDisplay', 'FinanceCard', (v) => <Selectable key={v.Type + v.Selected} selected={v.Selected}>{(props) => <C.MobileFinanceCard type={v.Type} title={v.Type === 'Income' ? 'Sale of Cattle' : 'Breeding Costs'} date="23 Jan, 2023" amount="$230" {...props} />}</Selectable>),
  'Mobile/Data Display/List Row': mobile('DataDisplay', 'ListRow', (v) => <C.MobileListRow type={v.Type}>{v.Type === 'Locked' ? 'Fixed option' : 'Your option'}</C.MobileListRow>),
  'Mobile/Data Display/Action Card': mobile('DataDisplay', 'ActionCard', () => <C.MobileActionCard title="Upload EID File" description="Upload a CSV or XLSX file to import EID tags (max size 50 MB)" action="Upload File" />),
  'Mobile/Data Display/Tracker Tile': mobile('DataDisplay', 'TrackerTile', (v) => <C.MobileTrackerTile tint={v.Tint} value="20" label="Pregnancy check required" />),
  'Mobile/Data Display/Stat Card': mobile('DataDisplay', 'StatCard', () => <C.MobileStatCard value="120" label="Cows" />),
  'Mobile/Data Display/Task Count': mobile('DataDisplay', 'TaskCount', () => <C.MobileTaskCount period="TODAY">4 tasks</C.MobileTaskCount>),
  'Mobile/Data Display/Due Counts': mobile('DataDisplay', 'DueCounts', () => <C.MobileDueCounts now="04" soon="04" later="04" />),
  'Mobile/Data Display/Activity Card': mobile('DataDisplay', 'ActivityCard', (v) => <C.MobileActivityCard title="Breeding" description="Record production details in Cattlytics to track breeding." {...(v.Content === 'Animals' ? { animals: '09 Animals' } : { tags: ['EAR-1234567', 'EAR-1234567'] })} />),
  'Mobile/Data Display/History Entry': mobile('DataDisplay', 'HistoryEntry', () => entry),
  'Mobile/Data Display/History Month': mobile('DataDisplay', 'HistoryMonth', (v) => <C.MobileHistoryMonth key={v.Open} month="October 2021" count="3 Activities" defaultOpen={v.Open === 'Yes'}>{entry}</C.MobileHistoryMonth>),
  'Mobile/Data Display/Notification Item': mobile('DataDisplay', 'NotificationItem', (v) => <C.MobileNotificationItem state={v.State} title="Calving Reminder" earTag="EAR-1234567" time="6 h" message="Prepare for the upcoming breeding activity. Act now for a smooth and successful calving process." />),
  'Mobile/Data Display/Detail Card': mobile('DataDisplay', 'DetailCard', () => <C.MobileDetailCard rows={[['Name:', 'North field'], ['Location Type:', 'Farm Grounds'], ['Total Area:', '200 acres'], ['Total Capacity:', '138/200'], ['Ownership:', 'Owned']]} />),
  'Mobile/Data Display/Finance Summary': mobile('DataDisplay', 'FinanceSummary', () => <C.MobileFinanceSummary total="-$150" groups={[{ label: 'Income', amount: '$300', items: [['Sale of Cattle', '$200'], ['Pasture Rent', '$50'], ['Product Sales', '$50']] }, { label: 'Expense', amount: '$450', items: [['Purchased Cattle', '$400'], ['Breeding Costs', '$50']] }]} />),
  'Mobile/Data Display/Calving Record': mobile('DataDisplay', 'CalvingRecord', () => <C.MobileCalvingRecord date="Jan 26, 2025" calf="EAR-123456" sire="EAR-45678" ease="Easy" />),
  'Mobile/Data Display/Detail Row': mobile('DataDisplay', 'DetailRow', () => <C.MobileDetailRow label="Label:" value="Value" />),
  'Mobile/Data Display/Summary Line': mobile('DataDisplay', 'SummaryLine', (v) => <C.MobileSummaryLine type={v.Type} label="Label" amount="$200" />),
  'Mobile/Data Display/Current Plan': mobile('DataDisplay', 'CurrentPlan', () => <C.MobileCurrentPlan price="$11.99" animals="20-99 Animals" due="Due on: 2 March 2024" />),
  'Mobile/Data Display/Subscription Card': mobile('DataDisplay', 'SubscriptionCard', () => <C.MobileSubscriptionCard plan="Monthly Plan" price="$11.99" animals="20-99 Animals" due="Payment due on: 2 March 2024" note="Your plan will automatically renew. You can cancel the subscription anytime." />),
  'Mobile/Data Display/Set-up Step Card': mobile('DataDisplay', 'SetupStepCard', () => <C.MobileSetupStepCard step="STEP 02" status="In Progress" title="Pastures" description="What this step sets up and why it is useful." added="02 Pastures Added" action="Add Pastures" />),
  'Mobile/Data Display/Calendar Day': mobile('DataDisplay', 'CalendarDay', (v) => <C.MobileCalendarDay weekday="Mon" date="12" state={v.State} />),
  'Mobile/Data Display/Calendar Event': mobile('DataDisplay', 'CalendarEvent', (v) => <C.MobileCalendarEvent type={v.Type}>Breeding</C.MobileCalendarEvent>),

  'Mobile/Feedback/Bottom Sheet': mobile('Feedback', 'BottomSheet', () => <Reopen>{(close) => <C.MobileBottomSheet title="Delete Activity" message="Are you sure you want to delete this activity?" onCancel={close} onAction={close} />}</Reopen>),
  'Mobile/Feedback/Assistant Popover': mobile('Feedback', 'AssistantPopover', () => <Reopen>{(close) => <C.MobileAssistantPopover items={['Add and find cattle', 'Record activities', 'Answer questions about your herd']} onClose={close} onAction={close} />}</Reopen>),
  'Mobile/Feedback/Alert Banner': mobile('Feedback', 'AlertBanner', () => <C.MobileAlertBanner>OVERDUE CALVING</C.MobileAlertBanner>),
  'Mobile/Feedback/Reader Banner': mobile('Feedback', 'ReaderBanner', () => <C.MobileReaderBanner />),
  'Mobile/Feedback/Device Banner': mobile('Feedback', 'DeviceBanner', () => <C.MobileDeviceBanner />),
  'Mobile/States/Empty Card': mobile('States', 'EmptyCard', (v) => <C.MobileEmptyCard content={v.Content} />),
  'Mobile/States/Importing': mobile('States', 'Importing', () => <C.MobileImporting />),
};

// "Icons/Bell Filled" -> BellFilled
export const iconExport = (name) => name.slice('Icons/'.length).replace(/(^|[ -])(\w)/g, (_, __, letter) => letter.toUpperCase());

export function demoFor(item) {
  if (item.category !== 'Icons' || item.name.startsWith('Mobile/')) return DEMOS[item.name];
  const name = iconExport(item.name);
  const Icon = I[name];
  return { file: 'src/components/Icons/index.jsx', name, render: () => <Icon /> };
}
