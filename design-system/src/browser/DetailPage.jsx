import { useContext, useLayoutEffect, useRef, useState } from 'react';
import { iconSvg, useCopy } from './copy.js';
import { closestVariant, parseVariant, promptFor, slug } from './library.js';
import { demoFor } from './demos.jsx';
import { LibraryContext, Live, Preview, SvgCopied } from './Figma.jsx';

// `text` can be a function, for code that is read only when it is copied.
function CopyButton({ item, what, text }) {
  const [state, copy] = useCopy();
  return (
    <>
      <button className="copy" aria-label={`Copy ${what} for ${item.name}`} onClick={() => copy(typeof text === 'function' ? text() : text)}>
        {state || `Copy ${what}`}
      </button>
      {what === 'SVG' ? <SvgCopied state={state} /> : <span className="sr" role="status">{state}</span>}
    </>
  );
}

function Segmented({ label, options, value, onChange, children, className = '' }) {
  return (
    <div className={'ctl ' + className} role="group" aria-label={label}>
      {children}
      <div className="seg">
        {options.map(([key, text]) => (
          <button key={key} aria-pressed={key === value} onClick={() => onChange(key)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

function ComponentLinks({ names }) {
  const { byName } = useContext(LibraryContext);
  return (
    <div className="deps">
      {names.map((n) => (
        <a key={n} href={'#' + byName[n].id}>
          {n}
        </a>
      ))}
    </div>
  );
}

export function DetailPage({ item, mobile }) {
  const { items } = useContext(LibraryContext);
  const [picked, setPicked] = useState(0);
  const [zoom, setZoom] = useState('fit');
  const [room, setRoom] = useState(Infinity);
  const stage = useRef(null);

  useLayoutEffect(() => {
    const measure = () => setRoom(stage.current.clientWidth - 2 * parseFloat(getComputedStyle(stage.current).paddingLeft));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  const { variants } = item;
  const variant = variants[picked];
  const options = variants.map((v) => parseVariant(v.name));
  const keys = Object.keys(options[0]);
  const values = (key) => [...new Set(options.map((o) => o[key]))];
  const width = variant.w;
  const source = item.ref || mobile ? null : demoFor(item);
  const tooWide = width > room;
  const scale = item.category === 'Icons' ? 4 : zoom === 'fit' ? Math.min(1, room / width) : 1;
  const usedIn = item.ref ? [] : items.filter((o) => o.deps.includes(item.name)).map((o) => o.name);
  const siblings = items.filter((o) => o.category === item.category);
  const previous = siblings[siblings.indexOf(item) - 1];
  const next = siblings[siblings.indexOf(item) + 1];

  const details = [
    mobile && ['React component', 'Not built yet. This is the Figma design.'],
    source && ['React component', <code>{`${source.name} in design-system/${source.file}`}</code>],
    ['Figma section', `${item.section} / ${item.group}`],
    item.node && ['Figma node', item.node],
    keys.length > 0 && ['Variants', <ul>{keys.map((k) => <li key={k}>{k}: {values(k).join(', ')}</li>)}</ul>],
    item.props.length > 0 && ['Properties', <ul>{item.props.map(([name, about]) => <li key={name}>{name} {about}</li>)}</ul>],
    item.states && ['States', item.states],
    item.deps.length > 0 && ['Built with', <ComponentLinks names={item.deps} />],
    usedIn.length > 0 && ['Used in', <ComponentLinks names={usedIn} />],
  ].filter(Boolean);

  return (
    <>
      <div className="crumb">
        <a href={mobile ? '#mobile' : '#all'}>{mobile ? 'All Mobile Components' : 'All Components'}</a>
        <span>/</span>
        <a href={'#' + (mobile ? 'mobile-' : '') + slug(item.category)}>{item.category}</a>
        {!mobile && <><span>/</span><span>{item.group}</span></>}
      </div>
      <h1>{item.name}</h1>
      {item.desc && <p className="lead">{item.desc}</p>}

      <div className="box">
        <div className="bar">
          {keys.map((key) => (
            <Segmented
              key={key}
              label={key}
              options={values(key).map((v) => [v, v])}
              value={options[picked][key]}
              onChange={(value) => setPicked(closestVariant(options, picked, key, value))}
            >
              {key}
            </Segmented>
          ))}
          {tooWide && <Segmented className="zoom" label="Zoom" options={[['fit', 'Fit'], ['full', '100%']]} value={zoom} onChange={setZoom} />}
          {!item.ref && (
            <span className="n" style={tooWide ? undefined : { marginLeft: 'auto' }}>
              {variant.fw || variant.w} × {variant.fh || variant.h}px
            </span>
          )}
        </div>
        <div className={/^Forms\/Dropdown(\/(Multi-select|Filter))?$/.test(item.name) ? 'stage roomy' : 'stage'} id="stage" ref={stage} tabIndex={0} role="region" aria-label="Preview">
          <div>
            <Live key={variant.name} item={item} variant={variant} scale={scale} />
          </div>
          {item.category === 'Icons' && !mobile && <CopyButton item={item} what="SVG" text={() => iconSvg(stage.current.querySelector('svg'), item.id)} />}
        </div>
      </div>
      {!item.ref && !mobile && (
        <div className="code" key={variant.name}>
          <code id="snip">{promptFor(item, variant, source)}</code>
          <CopyButton item={item} what="prompt" text={promptFor(item, variant, source)} />
        </div>
      )}

      {variants.length > 1 && (
        <>
          <h2>All {variants.length} variants</h2>
          <div className="vs">
            {variants.map((v, i) => (
              <button
                key={v.name}
                className="v"
                aria-pressed={i === picked}
                onClick={() => {
                  setPicked(i);
                  stage.current.scrollIntoView({ block: 'nearest' });
                }}
              >
                <Preview item={item} variants={[v]} width={240} height={118} />
                <span className="t">{v.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <h2>Details</h2>
      <dl>
        {details.map(([term, about]) => (
          <div key={term} className="row">
            <dt>{term}</dt>
            <dd>{about}</dd>
          </div>
        ))}
      </dl>
      <div className="pn">
        {previous && <a href={'#' + previous.id}><small>Previous</small>{previous.name}</a>}
        {next && <a className="next" href={'#' + next.id}><small>Next</small>{next.name}</a>}
      </div>
    </>
  );
}
