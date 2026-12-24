// Sample data for the History template. Replace it with the product's own.
import { Calving, DeadAnimal, ObservationActivity, PregnancyCheck, Scales, Tag, Transfer, WeightMeasurement } from '../components/Icons';
import { CATTLE, LOCATIONS } from './data.js';

export const USERS = ['Ben Carter', 'John Doe', 'Maria Lopez', 'Sam Reed'];

const DAY = 86400000;
const long = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace(/ (\d{4})$/, ', $1').replace('Sept', 'Sep');
const SCORES = ['4 – Borderline', '5 – Ideal', '6 – Good'];
const TREATMENTS = [['Penicillin', '10 ml', 21], ['Oxytetracycline', '20 ml', 28], ['Ivermectin', '8 ml', 35]];

// Each kind of activity: its icon and category, the animals it is for, the line under its title, and its own details.
const KINDS = [
  ['Weight Measurement', WeightMeasurement, 'Other', ['Steer', 'Calf'], (i) => {
    const weight = `${550 + ((i * 37) % 300)} LBS`;
    return [`Weight: ${weight}`, { Weight: weight }];
  }],
  ['New Treatment', Scales, 'Health', ['Cow', 'Steer'], (i, time) => {
    const [name, dosage, days] = TREATMENTS[i % 3];
    return [`${name} given | Withdrawal until ${long(time + days * DAY)}`, { Treatment: name, Dosage: dosage, Withdrawal: `${days} days, until ${long(time + days * DAY)}` }];
  }],
  ['Body Condition Score', ObservationActivity, 'Health', ['Cow'], (i) => [`Body condition score: ${SCORES[i % 3]}`, { 'Body condition score': SCORES[i % 3] }]],
  ['Calving', Calving, 'Health', ['Cow'], (i) => [`Calf ear tag: C${3100 + i}`, { 'Calf ear tag': `C${3100 + i}`, 'Calf sex': i % 2 ? 'Heifer' : 'Bull', 'Birth weight': `${70 + (i % 20)} LBS` }]],
  ['Pregnancy Check', PregnancyCheck, 'Health', ['Cow'], (i) => [`Result: ${i % 3 ? 'Pregnant' : 'Open'}`, { Result: i % 3 ? 'Pregnant' : 'Open' }]],
  ['Pasture Movement', Transfer, 'Movement', ['Cow', 'Calf'], (i) => [`Moved to ${LOCATIONS[i % 4]}`, { From: LOCATIONS[(i + 1) % 4], To: LOCATIONS[i % 4] }]],
  ['Tag Assignment', Tag, 'Other', ['Calf'], (i) => [`New ear tag: N${4200 + i}`, { 'New ear tag': `N${4200 + i}` }]],
  ['Dead Animal Record', DeadAnimal, 'Sales & losses', ['Calf', 'Steer'], (i) => [`Cause: ${i % 2 ? 'Respiratory illness' : 'Unknown'}`, { Cause: i % 2 ? 'Respiratory illness' : 'Unknown' }]],
];
export const ACTIVITIES = KINDS.map(([title]) => title);
const NOTES = { 'New Treatment': 'Mild cough since Friday. Keep in the hospital pen and check the temperature again in two days.', 'Pregnancy Check': 'Calm during the check' };
const ONE_ANIMAL = ['Calving', 'Tag Assignment', 'Dead Animal Record'];

const pairs = (details) => Object.entries(details).map(([label, value]) => ({ label, value }));

// `n` is its place in the month, newest first, and `kind` counts through KINDS.
function activity(id, time, n, kind) {
  const [title, icon, category, types, own] = KINDS[kind % KINDS.length];
  const herd = CATTLE.filter((c) => types.includes(c.type));
  const count = ONE_ANIMAL.includes(title) ? 1 : title === 'Weight Measurement' ? 90 : 1 + (id % 5);
  const animals = Array.from({ length: count }, (_, n) => herd[(id * 7 + n) % herd.length]);
  const [meta, details] = own(id, time);
  const user = USERS[id % 4];
  const at = `${long(time)} | ${String(16 - (n % 8)).padStart(2, '0')}:${10 + ((id * 7) % 50)}`;
  return {
    id,
    icon,
    category,
    count,
    when: `${new Date(time).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })}, ${at}`,
    place: 'Texas Farm',
    date: new Date(time).toISOString().slice(0, 10),
    user,
    animals,
    day: new Date(time).getUTCDate(),
    month: new Date(time).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
    title,
    meta: `${meta} | Animal count: ${count}`,
    tags: animals.slice(0, 3).map((c) => c.earTag),
    more: count - 3,
    details: pairs({ 'Activity date': long(time), ...details, Notes: (id % 2 && NOTES[title]) || 'N/A', Attachments: 'N/A' }),
    log: pairs({ 'Recorded by': user, 'Date & time': at, 'Modified by': id % 3 ? 'N/A' : USERS[(id + 1) % 4], 'Last modified': at }),
  };
}

// Month, year, activities, and the last day that has one.
let id = 0;
export const HISTORY = [[11, 2026, 8, 23], [7, 2026, 16, 31], [6, 2026, 24, 31], [5, 2026, 18, 30], [4, 2026, 2, 19], [3, 2026, 12, 29], [2, 2026, 9, 27], [1, 2026, 6, 25], [0, 2026, 11, 30]].map(([month, year, count, last]) => ({
  title: new Date(Date.UTC(year, month)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  activities: Array.from({ length: count }, (_, n) => {
    const first = n % 8 === 3 || n % 8 === 4 ? n - (n % 8) + 2 : n; // The third to fifth of every eight are the same kind on one day.
    return activity(id++, Date.UTC(year, month, last - Math.floor((first * (last - 1)) / count)), n, first);
  }),
}));
