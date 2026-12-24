// Sample data for the templates. Replace it with the product's own.
import { TAG_COLORS } from '../components/Feedback/CattleFilters.jsx';
import { Cow, Download, FeederHeifer, Plus, PregnantCows, ReplacementHeifer, Settings, Steer, Yearling } from '../components/Icons';

export const TYPE_ICONS = { Bull: Yearling, Cow, Calf: FeederHeifer, 'Replacement Heifer': ReplacementHeifer, Steer, 'Pregnant Cow': PregnantCows };
export const BREEDS = ['Africander', 'Angus', 'Hereford', 'Simmental'];
export const LOCATIONS = ['Prairie Pasture', 'Moorland Pasture', 'North Pen', 'South Pen'];
export const VACCINES = ['Blackleg', 'Brucellosis', 'Leptospirosis', 'Respiratory (IBR, BVD)'];
export const GROUPS = ['Spring Calves', 'Breeding Herd', 'Finishing Lot'];

const COUNTS = { Cow: 89, Steer: 57, Calf: 36, Bull: 8, 'Replacement Heifer': 2 };
const BASE_WEIGHT = { Cow: 1080, Steer: 860, Calf: 310, Bull: 1520, 'Replacement Heifer': 720 };
const GROUP_OF = { Cow: GROUPS[1], Steer: GROUPS[2], Calf: GROUPS[0], Bull: GROUPS[1], 'Replacement Heifer': GROUPS[1] };
const NAMES = ['Luc', 'Bella', 'Daisy', 'Rex', 'Rosie', 'Leo', 'Obe', 'Koo'];

const herd = Object.entries(COUNTS).flatMap(([type, count]) => Array.from({ length: count }, (_, n) => ({ type, n })));

// 73 shares no factor with 192, so stepping by it mixes the types without repeating an animal.
export const CATTLE = herd.map((_, i) => {
  const { type, n } = herd[(i * 73) % herd.length];
  return {
    id: i + 1,
    earTag: `${'HKTM'[i % 4]}${2001 + i * 7}`,
    status: 'Active',
    detail: type === 'Cow' ? (n < 6 ? 'Pregnant' : n % 3 ? 'Open' : 'Exposed') : '',
    name: i % 3 ? NAMES[i % NAMES.length] : 'N/A',
    type,
    breed: BREEDS[Math.floor(i * 2.7) % 4],
    pounds: BASE_WEIGHT[type] + ((i * 37) % 160),
    electronicId: i % 3 === 1 ? String(840472910000 + i * 13) : 'N/A',
    location: LOCATIONS[Math.floor(i * 1.3) % 4],
    group: GROUP_OF[type],
    tagColor: TAG_COLORS[(i * 5) % TAG_COLORS.length],
    lock: i % 9 ? 'Unlocked' : 'Locked',
    withdrawal: i % 7 ? 'Not In Withdrawal' : 'In Withdrawal',
    vaccine: VACCINES[Math.floor(i * 1.7) % 5] ?? '',
  };
});

const pairs = (rows) => rows.map(([label, ...values]) => ({ label, values }));

export const FINANCES = {
  2026: pairs([['Jan', 21500, 18900], ['Feb', 13000, 21200], ['Mar', 22800, 7200], ['Apr', 19200, 13100], ['May', 14600, 20300], ['Jun', 20800, 19600], ['Jul', 21900, 16200], ['Aug', 12400, 16100], ['Sep', 19400, 21500], ['Oct', 22300, 16200], ['Nov', 18100, 16100], ['Dec', 20300, 17200]]),
  2025: pairs([['Jan', 17200, 15100], ['Feb', 14800, 16900], ['Mar', 18900, 11200], ['Apr', 16100, 12800], ['May', 15300, 17400], ['Jun', 18200, 15900], ['Jul', 19600, 14300], ['Aug', 13900, 15200], ['Sep', 17800, 18100], ['Oct', 20100, 15600], ['Nov', 16400, 14900], ['Dec', 18700, 16300]]),
};

// Weight change has one more value than there are labels.
export const PERIODS = {
  Week: {
    metrics: { gain: '3.2 lb', conversion: '6.3', cost: '$1.08' },
    feed: { max: 5000, step: 1000, data: pairs([['Mon', 1100, 1900, 1400], ['Tue', 1050, 1800, 1500], ['Wed', 1200, 1750, 1350], ['Thu', 980, 1850, 1550], ['Fri', 1150, 1950, 1450], ['Sat', 1020, 1700, 1300], ['Sun', 990, 1650, 1250]]) },
    change: { values: [-1, 0.5, -0.8, 1.2, 0.6, 3.4, 2.1, 2.8], selected: 4 },
    rain: [4, 9, 0, 21, 14, 6, 2],
  },
  Month: {
    metrics: { gain: '3.4 lb', conversion: '6.1', cost: '$1.05' },
    feed: { max: 40000, step: 10000, data: pairs([['Week 1', 7600, 12800, 9700], ['Week 2', 7300, 12500, 9900], ['Week 3', 7800, 12900, 10100], ['Week 4', 7490, 12600, 9800]]) },
    change: { values: [-3, 1.5, -1.2, 4.4, 6.1], selected: 2 },
    rain: [12, 18, 23, 8],
  },
  Year: {
    metrics: { gain: '3.1 lb', conversion: '6.4', cost: '$1.12' },
    feed: { max: 200000, step: 50000, data: pairs([['Jan', 38000, 52000, 41000], ['Feb', 36000, 50000, 40000], ['Mar', 34000, 51000, 42000], ['Apr', 29000, 49000, 43000], ['May', 25000, 46000, 41000], ['Jun', 23000, 44000, 42000], ['Jul', 24000, 45000, 44000], ['Aug', 26000, 48000, 45000], ['Sep', 29000, 51000, 44000], ['Oct', 32000, 53000, 43000], ['Nov', 35000, 55000, 42000], ['Dec', 33000, 54000, 41000]]) },
    change: { values: [-4, -2.5, -3.1, -1, 0.8, 2.2, 1.4, 5.6, 4.9, 3.2, 6.4, 5.8, 7.3], selected: 6 },
    rain: [22, 14, 17, 11, 9, 4, 3, 6, 12, 18, 21, 16],
  },
};

export const PENS = [
  { name: LOCATIONS[0], area: '42 acres', max: 80 },
  { name: LOCATIONS[1], area: '36 acres', max: 60 },
  { name: LOCATIONS[2], area: '3 acres', max: 75 },
  { name: LOCATIONS[3], area: '4 acres', max: 75 },
];

export const NOTICES = {
  today: [
    { id: 1, title: 'Calving due', earTag: CATTLE.find((c) => c.detail === 'Pregnant').earTag, time: '2h ago', message: 'Expected to calve on 26 Dec, 2026.', state: 'Unread' },
    { id: 2, title: 'Pasture alert', time: '5h ago', message: 'Moorland Pasture has 2 grazing days left.', state: 'Unread' },
  ],
  earlier: [{ id: 3, title: 'Weight recorded', earTag: 'K2008', time: '1d ago', message: 'John Doe recorded a new weight.' }],
};

// The top bar of each screen: its heading, one line about it, and its buttons.
const RANCH = 'Texas Farm';
export const TOPS = {
  Dashboard: { title: RANCH, description: "Welcome back. Here's what's happening on your ranch today.", actions: [{ label: 'Dashboard Settings', icon: Settings }, { label: 'Request a Widget', icon: Plus }] },
  'Manage Cattle': { title: 'Manage Cattle', description: 'View details by clicking Ear Tag. Add animals or use Bulk Import.', actions: [{ label: 'Add Animal', icon: Plus }, { label: 'Add Whole Herd', icon: Download }] },
  History: { title: 'History', description: 'Open a month to see its activities, then an activity to see its details.', actions: [] },
  Analytics: { title: 'Feedlot Analytics', description: `Feed, growth and pen use across ${RANCH}.`, actions: [{ label: 'Export Report', icon: Download }] },
};
