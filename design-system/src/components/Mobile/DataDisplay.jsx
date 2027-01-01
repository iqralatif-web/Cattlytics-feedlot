import { Activities, Calving, Castration, Cow, Delete, DownCaret, EditLine, Expense, FeedPlan, Finances, Income, Locations, Lots, MediaLibrary, MenusPlanner, More, Plus, PregnancyCheck, PurchaseOrder, RightCaret, Scheduler, TagFilled, Weaning } from '../Icons';
import { cx, drawIcon, kebab, useValue } from '../shared.jsx';
import { MobileButton, MobileTextLink } from './Actions.jsx';
import { MobileSelectionCheck } from './Forms.jsx';

const Circle = ({ icon, size, children }) => <span className="cl-m-circle" style={{ width: size, height: size }}>{children || drawIcon(icon, size === 26 ? 16 : size === 40 ? 20 : 18)}</span>;

// The icon takes the colour of the real ear tag.
export const MobileEarTag = ({ children, color = '#000', ...props }) => <span className="cl-m-tag" {...props}><TagFilled size={16} color={color} />{children}</span>;

// Tone: Green, Light.
export const MobileCountChip = ({ children, tone = 'Green' }) => <span className={cx('cl-m-tag', 'cl-m-count', tone === 'Green' && 'is-green')}>{tone === 'Light' && <TagFilled size={16} color="#000" />}{children}</span>;

export const MobileInfoChip = ({ children, icon = PurchaseOrder }) => <span className="cl-m-chip">{drawIcon(icon, 14)}{children}</span>;

// Status: Active, Sold.
export const MobileStatusChip = ({ status = 'Active', children = status, detail }) => (
  <span className={cx('cl-m-chip', status === 'Sold' && 'is-sold')}><i />{children}{detail && <small>{detail}</small>}</span>
);

export function MobileSectionHeader({ title, link = 'View All', onLink }) {
  return <div className="cl-m-section"><h3>{title}</h3>{link && <MobileTextLink onClick={onLink}>{link}</MobileTextLink>}</div>;
}

// Selected: None hides the check, No and Yes show it.
export function MobileAnimalCard({ tag, type = 'Heifer', status = 'Active', detail, selected = 'None', onSelect }) {
  return (
    <div className="cl-m-card is-animal">
      <div className="cl-m-head"><Circle size={26} icon={<TagFilled color="#000" />} /><b className="is-large">{tag}</b>{selected !== 'None' && <MobileSelectionCheck label={`Select ${tag}`} checked={selected === 'Yes'} onChange={(e) => onSelect?.(e.target.checked)} />}</div>
      <div className="cl-m-chips"><MobileInfoChip icon={Calving}>{type}</MobileInfoChip><MobileStatusChip status={status} detail={detail} /></div>
    </div>
  );
}

// `fill` is how full the location is, from 0 to 100.
export function MobileLocationCard({ name, type = 'Paddock', area, capacity, fill = 0 }) {
  return (
    <div className="cl-m-card">
      <div className="cl-m-head"><Circle size={26} icon={Locations} /><b>{name}</b></div>
      <div className="cl-m-chips"><MobileInfoChip icon={Locations}>{type}</MobileInfoChip><MobileInfoChip>{area}</MobileInfoChip></div>
      <div className="cl-m-capacity"><span>Animal Capacity</span><span>{capacity}</span><i role="meter" aria-label="Animal Capacity" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(fill)}><i style={{ width: `${fill}%` }} /></i></div>
    </div>
  );
}

export function MobileGroupCard({ name, initials, animals }) {
  return (
    <div className="cl-m-card">
      <div className="cl-m-head"><Circle size={26}>{initials}</Circle><b>{name}</b></div>
      <div className="cl-m-chips"><MobileStatusChip>{animals}</MobileStatusChip></div>
    </div>
  );
}

export function MobilePlanCard({ name, animals }) {
  return (
    <div className="cl-m-card is-plan">
      <div className="cl-m-head"><Circle size={26} icon={MenusPlanner} /><b className="is-large">{name}</b></div>
      <div className="cl-m-chips"><span className="cl-m-chip is-low">Associated Animals<small>{animals}</small></span></div>
    </div>
  );
}

// Type: Income, Expense.
export function MobileFinanceCard({ title, type = 'Income', date, amount, selected = 'No', onSelect }) {
  const out = type === 'Expense';
  return (
    <div className="cl-m-card is-finance">
      <div>
        <div className="cl-m-head"><Circle size={26} icon={Finances} /><b className="is-large">{title}</b></div>
        <div className="cl-m-chips"><MobileInfoChip icon={out ? <Expense color="#EF2424" /> : <Income color="#1F9A63" />}>{type}</MobileInfoChip><MobileInfoChip icon={Scheduler}>{date}</MobileInfoChip><MobileInfoChip icon={<Finances color="#000" />}>{amount}</MobileInfoChip></div>
      </div>
      <hr />
      <MobileSelectionCheck label={`Select ${title}`} checked={selected === 'Yes'} onChange={(e) => onSelect?.(e.target.checked)} />
    </div>
  );
}

// Type: Locked, Editable.
export function MobileListRow({ children, type = 'Locked', onMore }) {
  const locked = type === 'Locked';
  return <div className={cx('cl-m-row', locked && 'is-locked')}>{children}{!locked && <button type="button" aria-label="More" onClick={onMore}><More size={24} /></button>}</div>;
}

export function MobileActionCard({ title, description, icon = MediaLibrary, action, onAction }) {
  return (
    <div className="cl-m-card is-lined is-action">
      <div className="cl-m-head"><Circle size={40} icon={icon} /><b>{title}</b></div>
      <p>{description}</p>
      <MobileButton onClick={onAction}>{action}</MobileButton>
    </div>
  );
}

const TINTS = { Blue: Weaning, Purple: Castration, Pink: PregnancyCheck, Yellow: Activities };

// Tint: Blue, Purple, Pink, Yellow.
export function MobileTrackerTile({ value, label, tint = 'Blue', icon = TINTS[tint] }) {
  return <div className={`cl-m-tracker is-${kebab(tint)}`}><b>{value}</b><span>{label}</span>{drawIcon(icon, 58)}</div>;
}

export const MobileStatCard = ({ value, label, icon = Cow }) => <div className="cl-m-stat"><b>{value}</b><span>{label}</span>{drawIcon(icon, 64)}</div>;

export const MobileTaskCount = ({ period, children }) => <div className="cl-m-tasks"><span>{period}</span><b>{children}</b></div>;

export function MobileDueCounts({ now, soon, later }) {
  return (
    <div className="cl-m-due">
      {[['Due Now', now], ['Due Soon', soon], ['Due Later', later]].map(([label, count]) => <div key={label}><b>{count}</b> <span>cows</span><small>{label}</small></div>)}
    </div>
  );
}

// Give it tags while editing, or animals ("09 Animals") while viewing.
export function MobileActivityCard({ title, description, icon = FeedPlan, tags = [], animals, onEdit, onDelete, onAnimals }) {
  return (
    <div className="cl-m-card is-lined is-activity">
      <div className="cl-m-head"><Circle size={40}>{drawIcon(icon, 24)}</Circle><b>{title}</b><button type="button" aria-label="Delete" onClick={onDelete}><Delete size={20} color="#EF2424" /></button><button type="button" aria-label="Edit" onClick={onEdit}><EditLine size={20} /></button></div>
      <p>{description}</p>
      {animals ? <button type="button" className="cl-m-animals" onClick={onAnimals}><Circle size={28} icon={Lots} />{animals}<DownCaret size={16} /></button> : <div className="cl-m-chips">{tags.map((tag, i) => <MobileEarTag key={i}>{tag}</MobileEarTag>)}</div>}
    </div>
  );
}

export function MobileHistoryEntry({ day, weekday, title, lines = [], ...props }) {
  return (
    <button type="button" className="cl-m-entry" {...props}>
      <i>{day}<br />{weekday}</i>
      <span><b>{title}</b>{lines.map((line) => <small key={line}>{line}</small>)}</span>
      <RightCaret size={24} />
    </button>
  );
}

// The entries go inside.
export function MobileHistoryMonth({ month, count, open, defaultOpen = false, onToggle, children }) {
  const [shown, toggle] = useValue(open, defaultOpen, onToggle);
  return (
    <section className={cx('cl-m-month', shown && 'is-open')}>
      <button type="button" aria-expanded={shown} onClick={() => toggle(!shown)}>
        <span><b>{month}</b><small>{count}</small></span>
        {shown ? <i /> : <Plus size={16} />}
      </button>
      {shown && <div>{children}</div>}
    </section>
  );
}

// State: Unread, Read.
export function MobileNotificationItem({ title, earTag, time, message, state = 'Unread', ...props }) {
  return (
    <button type="button" className={cx('cl-m-notice', state === 'Unread' && 'is-unread')} {...props}>
      <span><b>{title}</b><MobileEarTag>{earTag}</MobileEarTag><time>{time}</time></span>
      <p>{message}</p>
    </button>
  );
}

export const MobileDetailRow = ({ label, value }) => <div className="cl-m-detail"><dt>{label}</dt><dd>{value}</dd></div>;

// rows: [label, value] pairs.
export const MobileDetailCard = ({ rows }) => <dl className="cl-m-card is-lined is-details">{rows.map(([label, value]) => <MobileDetailRow key={label} label={label} value={value} />)}</dl>;

// Type: Heading, Item.
export const MobileSummaryLine = ({ label, amount, type = 'Heading' }) => <div className={cx('cl-m-line', type === 'Heading' && 'is-heading')}><span>{label}</span><b>{amount}</b></div>;

// groups: { label, amount, items: [label, amount] pairs }.
export function MobileFinanceSummary({ groups, total }) {
  return (
    <div className="cl-m-summary">
      {groups.map((g) => <div key={g.label}><MobileSummaryLine label={g.label} amount={g.amount} />{g.items.map(([label, amount]) => <MobileSummaryLine key={label} type="Item" label={label} amount={amount} />)}</div>)}
      <hr />
      <div><MobileSummaryLine label="Total" amount={total} /></div>
    </div>
  );
}

const Fact = ({ label, tag, children }) => <span className="cl-m-chip is-fact">{label}<small>{tag && <TagFilled size={10} color="#000" />}{children}</small></span>;

export function MobileCalvingRecord({ date, calf, sire, ease }) {
  return (
    <div className="cl-m-calving">
      <b>{date}</b>
      <div><Fact label="Calf ID" tag>{calf}</Fact><Fact label="Sire ID" tag>{sire}</Fact><Fact label="Calving Ease">{ease}</Fact></div>
    </div>
  );
}

export function MobileCurrentPlan({ price, animals, due, action = 'Upgrade Plan', onAction }) {
  return (
    <div className="cl-m-plan">
      <p><b>{price}</b>/ month</p>
      <h3>{animals}</h3>
      <small>{due}</small>
      <MobileButton size="Small" onClick={onAction}>{action}</MobileButton>
    </div>
  );
}

export function MobileSubscriptionCard({ plan, price, animals, due, note, action = 'Upgrade/Cancel Subscription', onAction }) {
  return (
    <div className="cl-m-subscription">
      <header><h3>{plan}</h3><p><b>{price}</b>/ month</p></header>
      <div>{animals}<small>{due}</small></div>
      <p>{note}</p>
      <MobileButton type="Outline" size="Small" onClick={onAction}>{action}</MobileButton>
    </div>
  );
}

export function MobileSetupStepCard({ step, status, icon = Locations, title, description, added, action, onAction }) {
  return (
    <div className="cl-m-setup">
      <header><b>{step}</b><em>{status}</em></header>
      <i>{drawIcon(icon, 56)}</i>
      <div><h3>{title}</h3><p>{description}</p></div>
      {added && <span className="cl-m-chip">{added}</span>}
      <MobileButton onClick={onAction}>{action}</MobileButton>
    </div>
  );
}

// State: Default, Today, Other Month.
export const MobileCalendarDay = ({ weekday, date, state = 'Default', ...props }) => <button type="button" className={`cl-m-day is-${kebab(state)}`} aria-current={state === 'Today' ? 'date' : undefined} {...props}><small>{weekday}</small><span>{date}</span></button>;

// Type: Green, Yellow, Pending.
export const MobileCalendarEvent = ({ children, type = 'Green' }) => <div className={`cl-m-event is-${kebab(type)}`}>{children}</div>;
