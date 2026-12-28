import { Fragment, useContext, useLayoutEffect, useRef, useState } from 'react';
import { FigmaSvg, LibraryContext } from './Figma.jsx';
import { MOBILE_TEMPLATES } from './library.js';

export const PHONE = { w: 428, h: 926 };

// A mobile component as drawn in Figma. `text` lists [text in Figma, text on this screen].
function Fig({ name, variant = '', text = [], className = '' }) {
  const { byName } = useContext(LibraryContext);
  const { variants } = byName['Mobile/' + name];
  const { svg, w, h } = variants.find((v) => v.name === variant) || variants[0];
  const words = text.reduce((s, [from, to]) => s.replace(`>${from}</tspan>`, () => `>${to}</tspan>`), svg);
  return <div className={'m-fig ' + className} style={{ width: w, height: h }}><FigmaSvg svg={words} width={w} height={h} /></div>;
}

const Title = ({ children }) => {
  const { byName } = useContext(LibraryContext);
  const { svg, w, h } = byName['Mobile/Navigation/Header'].variants[0];
  const words = svg.replace(/x="160[\d.]*"( y="[\d.]+">)Screen title/, (_, rest) => `x="214" text-anchor="middle"${rest}${children}`);
  return <div className="m-fig m-title" style={{ width: w, height: h }}><FigmaSvg svg={words} width={w} height={h} /></div>;
};

const Section = ({ title }) => <Fig name="Data Display/Section Header" text={[['Section title', title]]} />;
const Pair = ({ children }) => <div className="m-pair">{children}</div>;
const Tile = ({ tint, n, a, b = '' }) => <Fig name="Data Display/Tracker Tile" variant={`Tint=${tint}`} text={[['20', n], ['Pregnancy check ', a], ['required', b]]} />;
const Stat = ({ n, of }) => <Fig name="Data Display/Stat Card" text={[['120', n], ['Cows', of]]} />;

const TAGS = ['2839123247654327', '2839123247654341', '2839123247654355', '2839123247654362', '2839123247654378', '2839123247654384', '2839123247654390'];
const ACTIVITIES = ['Breeding', 'Calving', 'Castration', 'Group Movement', 'New Treatment', 'Pasture Movement', 'Pasture Maintenance', 'Pregnancy Check', 'Promote to Bull', 'Promote to Cow', 'Weaning', 'Weight Measurement'];

const BODY = {
  Dashboard: {
    top: <Fig name="Navigation/Header" variant="Type=Home" />,
    body: (
      <>
        <Fig name="Feedback/Alert Banner" />
        <Section title="Activity Tracker" />
        <div className="m-card">
          <Tile tint="Blue" n="100" a="Calves not weaned" />
          <Tile tint="Purple" n="60" a="Bull calves " b="not castrated" />
          <Tile tint="Pink" n="20" a="Pregnancy check " b="required" />
          <Tile tint="Yellow" n="30" a="No activity " b="performed" />
        </div>
        <Section title="Cows Ready for Calving" />
        <Fig name="Data Display/Due Counts" />
        <Section title="Herd Breakdown" />
        <Pair><Stat n="250" of="Cows" /><Stat n="100" of="Bulls" /></Pair>
        <Pair><Stat n="120" of="Calves" /><Stat n="22" of="Steers" /></Pair>
      </>
    ),
    float: <Fig name="Actions/Assistant Button" className="m-ai" />,
  },
  Cattle: {
    top: <><Title>Cattle</Title><div className="m-search"><Fig name="Forms/Search" variant="Background=Tinted" /></div></>,
    body: TAGS.map((tag) => <Fig key={tag} name="Data Display/Animal Card" text={[[TAGS[0], tag]]} />),
    float: <Fig name="Actions/Floating Button" text={[['Add Group', 'Add Animal']]} className="m-add" />,
  },
  Activities: {
    top: <Title>Activities</Title>,
    white: true,
    body: ACTIVITIES.map((a) => <Fragment key={a}><Fig name="Navigation/Menu Item" text={[['Menu item', a]]} /></Fragment>),
  },
  Timeline: {
    top: <Title>History</Title>,
    body: (
      <>
        <Fig name="Data Display/History Month" variant="Open=Yes" text={[['3 Activities', '1 Activity']]} />
        {[['September 2021', '6'], ['August 2021', '2'], ['July 2021', '9'], ['June 2021', '4']].map(([month, n]) => (
          <Fig key={month} name="Data Display/History Month" text={[['October 2021', month], ['3 Activities', `${n} Activities`]]} />
        ))}
      </>
    ),
  },
  Notifications: {
    top: <Title>Notifications</Title>,
    white: true,
    flush: true,
    body: (
      <>
        {['6 h', '9 h'].map((t) => <Fig key={t} name="Data Display/Notification Item" text={[['6 h', t]]} />)}
        {['1 d', '2 d', '3 d', '5 d'].map((t) => <Fig key={t} name="Data Display/Notification Item" variant="State=Read" text={[['6 h', t]]} />)}
      </>
    ),
  },
};

export function MobileScreen({ page }) {
  const { top, body, float, white, flush } = BODY[page];
  return (
    <div className={'m-screen' + (white ? ' is-white' : '')} style={{ width: PHONE.w, height: PHONE.h }}>
      <div className="m-top">{top}</div>
      <div className={'m-body' + (flush ? ' is-flush' : '')} tabIndex={0} role="region" aria-label={`${page} screen`}>{body}</div>
      {float}
      <div className="m-nav">
        <Fig name="Navigation/Bottom Navigation" variant={`Active=${page}`} />
        {MOBILE_TEMPLATES.map((t, i) => <a key={t.id} href={'#' + t.id} aria-label={t.name} style={{ left: 24 + i * 78.75 }} />)}
      </div>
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
      <p className="lead">Sample screens put together from the mobile components in Figma.</p>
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
