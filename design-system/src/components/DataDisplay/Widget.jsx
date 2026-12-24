import { Button } from '../Actions/Button.jsx';
import { TextLink } from '../Actions/TextLink.jsx';
import { ArrowDown, Help, MenusPlanner, RightCaret, TagFilled, Warning } from '../Icons';
import { cx, drawIcon, kebab } from '../shared.jsx';
import { EarTags, FactChip } from './Badges.jsx';

// The children are the widget's items.
export function Widget({ title, help, onViewAll, children }) {
  return (
    <section className="cl-widget" aria-label={title}>
      <header>
        <h3>{title}</h3>
        {help && <span role="img" title={help} aria-label={help}><Help size={16} /></span>}
        <TextLink type="Neutral" underline onClick={onViewAll}>View all</TextLink>
      </header>
      <div tabIndex={0} role="group" aria-label={`${title} items`}>{children}</div>
    </section>
  );
}

// Priority: Low or Medium. A fact is { icon, label, value }.
export function CalvingItem({ earTag, priority, facts, onOpen }) {
  return (
    <div className={cx('cl-item', 'is-calving', `is-${kebab(priority)}`)}>
      <div className="cl-item-top">
        <i className="cl-disc"><TagFilled size={16} color="#F4B133" /></i>
        <span className="cl-item-name">{earTag}</span>
        <span className="cl-priority">{priority} Priority</span>
        <button type="button" aria-label={`Open ${earTag}`} onClick={onOpen}><RightCaret size={16} /></button>
      </div>
      <div className="cl-facts is-stacked">{facts.map((f) => <FactChip key={f.label} surface="White" {...f} />)}</div>
    </div>
  );
}

// Level: Warning or Urgent.
export function PastureAlertItem({ name, animals, message, value, valueLabel, trend, level = 'Warning' }) {
  return (
    <div className={cx('cl-item', 'is-pasture', `is-${kebab(level)}`)}>
      <div>
        <b>{name}<Warning size={14} /></b>
        <span>{animals}<em>{message}</em></span>
      </div>
      <div>
        <span><strong>{value}</strong>{valueLabel}</span>
        {trend && <small><ArrowDown size={12} />{trend}</small>}
      </div>
    </div>
  );
}

const ActivityTag = ({ icon, children }) => <span className="cl-activity-tag">{drawIcon(icon, 14)}{children}</span>;

export function TaskItem({ title, assignee, activity, activityIcon, facts, tags, more }) {
  return (
    <div className="cl-item is-task">
      <div>
        <i className="cl-disc"><MenusPlanner size={16} /></i>
        <span><b>{title}</b>{assignee}</span>
        <ActivityTag icon={activityIcon}>{activity}</ActivityTag>
      </div>
      <div className="cl-facts">{facts.map((f) => <FactChip key={f.label} surface="White" {...f} />)}</div>
      <EarTags tags={tags} more={more} surface="White" />
    </div>
  );
}

export function ActivityAlertItem({ earTag, activity, activityIcon, fact, description, onIgnore, onPerform }) {
  return (
    <div className="cl-item is-alert">
      <div className="cl-item-top">
        <i className="cl-disc"><TagFilled size={16} color="#F4B133" /></i>
        <span className="cl-item-name">{earTag}</span>
        <ActivityTag icon={activityIcon}>{activity}</ActivityTag>
      </div>
      <div>
        <FactChip surface="White" {...fact} />
        <span>{description}</span>
      </div>
      <hr />
      <div>
        <Button type="Secondary" size="Small" onClick={onIgnore}>Ignore Alert</Button>
        <Button size="Small" onClick={onPerform}>Perform Activity</Button>
      </div>
    </div>
  );
}

export function WorkerItem({ initials, name, lastSeen, lastActivity, tags, more }) {
  return (
    <div className="cl-item is-worker">
      <div>
        <i className="cl-disc">{initials}</i>
        <span><b>{name}</b>{lastSeen}</span>
      </div>
      <div>
        {lastActivity}
        <EarTags tags={tags} more={more} surface="White" />
      </div>
    </div>
  );
}

export function AnimalAlertItem({ earTag, note }) {
  return (
    <div className="cl-item is-animal">
      <div className="cl-item-top">
        <i className="cl-disc"><TagFilled size={16} color="#F4B133" /></i>
        <span className="cl-item-name">{earTag}</span>
      </div>
      <p>{note}</p>
    </div>
  );
}
