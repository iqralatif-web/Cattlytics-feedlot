import { TextLink } from '../Actions/TextLink.jsx';
import { Button } from '../Actions/Button.jsx';
import { Checkbox } from '../Forms/Checkbox.jsx';
import { Cow, Delete, Edit, Locations, Lock, PurchaseOrder, RightCaret, TagFilled } from '../Icons';
import { KpiIllustration } from '../illustrations.jsx';
import { cx, drawIcon, kebab, useValue } from '../shared.jsx';
import { Chip, StatusBadge, Tag } from './Badges.jsx';
import { DonutChart } from './DonutChart.jsx';
import { ProgressBar } from './ProgressBar.jsx';

export function CattleCard({ earTag, type, typeIcon, status, detail, locked, selected, defaultSelected = false, onSelect }) {
  const [on, setOn] = useValue(selected, defaultSelected, onSelect);
  return (
    <div className={cx('cl-cattle', on && !locked && 'is-selected', locked && 'is-locked')}>
      <div className="cl-card-top">
        <i className="cl-disc"><TagFilled size={16} color="#F4B133" /></i>
        <span>{earTag}</span>
        {locked ? <Lock size={20} role="img" aria-label="Locked" aria-hidden={undefined} /> : <Checkbox shape="Round" aria-label={`Select ${earTag}`} checked={on} onChange={(e) => setOn(e.target.checked)} />}
      </div>
      <div className="cl-chips">
        <Chip icon={typeIcon}>{type}</Chip>
        <StatusBadge status={status} detail={detail} />
      </div>
    </div>
  );
}

export function SummaryCard({ icon, value, label }) {
  return (
    <div className="cl-summary">
      <i className="cl-disc">{drawIcon(icon, 32)}</i>
      <div>
        <b>{value}</b>
        <span>{label}</span>
      </div>
    </div>
  );
}

// State: Default, Selected or Locked.
export function ActivityCard({ icon, title, description, tags = [], isNew, state = 'Default', lockedMessage, ...props }) {
  const locked = state === 'Locked';
  return (
    <button type="button" className={cx('cl-activity', state === 'Selected' && 'is-selected')} aria-pressed={state === 'Selected'} disabled={locked} {...props}>
      <i className="cl-disc">{drawIcon(icon, 30)}</i>
      <span>
        <span className="cl-activity-title">
          {title}
          {isNew && <Tag type="New" />}
          {locked && <Lock size={16} />}
        </span>
        <span className="cl-activity-text">{description}</span>
        {locked ? <span className="cl-activity-plan">{lockedMessage}</span> : <span className="cl-chips">{tags.map((t) => <Tag key={t} type="Category">{t}</Tag>)}</span>}
      </span>
    </button>
  );
}

export function UserCard({ initials, name, role }) {
  return (
    <div className="cl-user">
      <i className="cl-avatar">{initials}</i>
      <div>
        <b>{name}</b>
        <span>{role}</span>
      </div>
    </div>
  );
}

// State: Default or Locked.
export function LocationCard({ name, area, animals, value, max, capacity, state = 'Default', onUnlock }) {
  const locked = state === 'Locked';
  return (
    <div className="cl-location">
      <div className="cl-card-top">
        <i className="cl-disc">{locked ? <Lock size={16} /> : <Locations size={16} />}</i>
        <span>{name}</span>
        {locked && <TextLink underline onClick={onUnlock}>Unlock</TextLink>}
      </div>
      <div className="cl-chips">
        <Chip icon={PurchaseOrder}>{area}</Chip>
        <Chip icon={Cow}>{animals}</Chip>
      </div>
      <ProgressBar value={value} max={max} current={animals} capacity={capacity} />
    </div>
  );
}

// Status: Ready, Duplicate or Failed.
export function ImportStatusCard({ status, count, title, description, selected, ...props }) {
  return (
    <button type="button" className={cx('cl-import', `is-${kebab(status)}`, selected && 'is-selected')} aria-pressed={!!selected} {...props}>
      <b>{count}</b>
      <strong>{title}</strong>
      <span>{description}</span>
    </button>
  );
}

// illustration replaces the cattle drawing in the corner.
export function KpiCard({ value, label, illustration = <KpiIllustration />, ...props }) {
  return (
    <button type="button" className="cl-kpi" {...props}>
      {illustration}
      <b>{value}</b>
      <span>{label}</span>
      <RightCaret size={16} />
    </button>
  );
}

// Status: Completed, In Progress or Not Started.
export function SetupStepCard({ step, icon, title, description, summary, status, action, onAction }) {
  const done = status === 'Completed';
  return (
    <div className="cl-setup">
      <div>
        {step}
        {!done && <Tag type={status} />}
      </div>
      <i className="cl-disc">{drawIcon(icon, 64)}</i>
      <b>{title}</b>
      <p>{description}</p>
      {summary && <small>{summary}</small>}
      {done ? <Tag type={status} /> : <Button size="Medium" onClick={onAction}>{action}</Button>}
    </div>
  );
}

// Tint: Blue, Purple, Pink or Yellow.
export function TrackerTile({ icon, caption, value, tint = 'Blue' }) {
  return (
    <div className={cx('cl-tracker', `is-${kebab(tint)}`)}>
      <i className="cl-disc">{drawIcon(icon, 24)}</i>
      <div>
        <span>{caption}</span>
        <b>{value}</b>
      </div>
    </div>
  );
}

export function MetricTile({ label, value }) {
  return (
    <div className="cl-metric">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

// A fact is { label, value }. The items feed the donut chart.
export function InventoryCard({ name, facts, items, onEdit, onDelete, onRestock }) {
  return (
    <div className="cl-inventory">
      <div>
        <b>{name}</b>
        <button type="button" aria-label={`Edit ${name}`} onClick={onEdit}><Edit size={20} color="#1F9A63" /></button>
        <button type="button" aria-label={`Delete ${name}`} onClick={onDelete}><Delete size={20} color="#EF2424" /></button>
        <TextLink underline onClick={onRestock}>Restock</TextLink>
      </div>
      <div>
        {facts.map((f) => (
          <span key={f.label}>
            {f.label}
            <span>{f.value}</span>
          </span>
        ))}
      </div>
      <DonutChart items={items} />
    </div>
  );
}
