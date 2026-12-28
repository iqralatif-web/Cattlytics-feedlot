import { useLayoutEffect, useRef, useState } from 'react';
import * as C from '../components';
import { MOBILE_TEMPLATES } from './library.js';

export const PHONE = { w: 428, h: 926 };

const TAGS = ['2839123247654327', '2839123247654341', '2839123247654355', '2839123247654362', '2839123247654378', '2839123247654384', '2839123247654390'];
const ACTIVITIES = ['Breeding', 'Calving', 'Castration', 'Group Movement', 'New Treatment', 'Pasture Movement', 'Pasture Maintenance', 'Pregnancy Check', 'Promote to Bull', 'Promote to Cow', 'Weaning', 'Weight Measurement'];
const MONTHS = [
  ['October 2021', [['23', 'Sat', 'Pasture Movement', 'Moved to: North field', 'Animal count: 20'], ['11', 'Mon', 'Weaning', 'Group: Calves', 'Animal count: 12']]],
  ['September 2021', [['28', 'Tue', 'Pregnancy Check', 'Result: Pregnant', 'Animal count: 8']]],
  ['August 2021', [['19', 'Thu', 'Castration', 'Method: Banding', 'Animal count: 6'], ['04', 'Wed', 'Breeding', 'Method: Natural', 'Animal count: 15']]],
  ['July 2021', [['15', 'Thu', 'Weight Measurement', 'Average: 550 kgs', 'Animal count: 32']]],
];
const NOTICE = { title: 'Calving Reminder', earTag: 'EAR-1234567', message: 'Prepare for the upcoming breeding activity. Act now for a smooth and successful calving process.' };
const title = (text) => <C.MobileHeader title={text} actions={[]} />;

const BODY = {
  Dashboard: {
    top: <C.MobileHeader type="Home" />,
    body: (
      <>
        <C.MobileAlertBanner>OVERDUE CALVING</C.MobileAlertBanner>
        <C.MobileSectionHeader title="Activity Tracker" />
        <div className="m-tiles">
          <C.MobileTrackerTile tint="Blue" value="100" label="Calves not weaned" />
          <C.MobileTrackerTile tint="Purple" value="60" label="Bull calves not castrated" />
          <C.MobileTrackerTile tint="Pink" value="20" label="Pregnancy check required" />
          <C.MobileTrackerTile tint="Yellow" value="30" label="No activity performed" />
        </div>
        <C.MobileSectionHeader title="Cows Ready for Calving" />
        <C.MobileDueCounts now="04" soon="04" later="04" />
        <C.MobileSectionHeader title="Herd Breakdown" />
        <div className="m-stats">{[['250', 'Cows'], ['100', 'Bulls'], ['120', 'Calves'], ['22', 'Steers']].map(([value, label]) => <C.MobileStatCard key={label} value={value} label={label} />)}</div>
      </>
    ),
    float: <C.MobileAssistantButton />,
  },
  Cattle: {
    top: <>{title('Cattle')}<div className="m-search"><C.MobileSearch background="Tinted" /></div></>,
    body: TAGS.map((tag) => <C.MobileAnimalCard key={tag} tag={tag} detail="Pregnant" />),
    float: <C.MobileFloatingButton>Add Animal</C.MobileFloatingButton>,
  },
  Activities: {
    top: title('Activities'),
    look: ' is-list',
    body: ACTIVITIES.map((a) => <C.MobileMenuItem key={a} label={a} />),
  },
  Timeline: {
    top: title('History'),
    body: MONTHS.map(([month, entries], i) => (
      <C.MobileHistoryMonth key={month} month={month} count={entries.length === 1 ? '1 Activity' : `${entries.length} Activities`} defaultOpen={!i}>
        {entries.map(([day, weekday, name, ...lines]) => <C.MobileHistoryEntry key={day} day={day} weekday={weekday} title={name} lines={lines} />)}
      </C.MobileHistoryMonth>
    )),
  },
  Notifications: {
    top: title('Notifications'),
    look: ' is-flush',
    body: ['6 h', '9 h', '1 d', '2 d', '3 d', '5 d'].map((time, i) => <C.MobileNotificationItem key={time} {...NOTICE} time={time} state={i < 2 ? 'Unread' : 'Read'} />),
  },
};

export function MobileScreen({ page }) {
  const { top, body, float, look = '' } = BODY[page];
  return (
    <div className="m-screen" style={{ width: PHONE.w, height: PHONE.h }}>
      <div className="m-top">{top}</div>
      <div key={page} className={'m-body' + look} tabIndex={0} role="region" aria-label={`${page} screen`}>{body}</div>
      {float && <div className="m-float">{float}</div>}
      <C.MobileBottomNavigation active={page} badge="10" onChange={(next) => (location.hash = MOBILE_TEMPLATES.find((t) => t.page === next).id)} />
    </div>
  );
}

export function MobileTemplate({ template }) {
  const area = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    // The whole phone fits the window, down to a size that is still readable.
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => setScale(Math.min(1, width / PHONE.w, Math.max(0.7, height / PHONE.h))));
    observer.observe(area.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="template">
      <div className="view-bar"><b>{template.name}</b></div>
      <div className="m-stage" ref={area}>
        <Phone page={template.page} scale={scale} />
      </div>
    </section>
  );
}

export const Phone = ({ page, scale }) => (
  <div className="m-phone" style={{ width: PHONE.w * scale, height: PHONE.h * scale }}>
    <div style={{ transform: `scale(${scale})` }}><MobileScreen page={page} /></div>
  </div>
);

export function MobileTemplates() {
  return (
    <div className="wrap">
      <h1>Mobile App Templates</h1>
      <p className="lead">Sample screens built from the mobile components.</p>
      <div className="m-grid">
        {MOBILE_TEMPLATES.map((t) => (
          <div key={t.id} className="card">
            <div className="m-thumb" inert><Phone page={t.page} scale={0.5} /></div>
            <div className="meta"><h3><a className="go" href={'#' + t.id}>{t.name}</a></h3></div>
          </div>
        ))}
      </div>
    </div>
  );
}
