import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { closestVariant, parseVariant, promptFor, slug, svgSize } from './library.js';
import { FigmaSvg, LibraryContext, Preview } from './Figma.jsx';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Some embedded viewers refuse the clipboard API, so fall back to a selected text area.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

function CopyPrompt({ item, text }) {
  const [state, setState] = useState('');
  useEffect(() => {
    if (!state) return;
    const timer = setTimeout(() => setState(''), 1800);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <div className="code">
      <code id="snip">{text}</code>
      <button className="copy" aria-label={`Copy prompt for ${item.name}`} onClick={async () => setState((await copyText(text)) ? 'Copied' : 'Copy failed')}>
        {state || 'Copy prompt'}
      </button>
      <span className="sr" role="status">{state}</span>
    </div>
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

export function DetailPage({ item }) {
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
  const [width] = svgSize(variant.svg);
  const tooWide = width > room;
  const scale = item.category === 'Icons' ? 4 : zoom === 'fit' ? Math.min(1, room / width) : 1;
  const usedIn = item.ref ? [] : items.filter((o) => o.deps.includes(item.name)).map((o) => o.name);
  const siblings = items.filter((o) => o.category === item.category);
  const previous = siblings[siblings.indexOf(item) - 1];
  const next = siblings[siblings.indexOf(item) + 1];

  const details = [
    ['Figma section', `${item.section} / ${item.group}`],
    ['Figma node', item.node],
    keys.length > 0 && ['Variants', <ul>{keys.map((k) => <li key={k}>{k}: {values(k).join(', ')}</li>)}</ul>],
    item.props.length > 0 && ['Properties', <ul>{item.props.map(([name, about]) => <li key={name}>{name} {about}</li>)}</ul>],
    item.states && ['States', item.states],
    item.deps.length > 0 && ['Built with', <ComponentLinks names={item.deps} />],
    usedIn.length > 0 && ['Used in', <ComponentLinks names={usedIn} />],
  ].filter(Boolean);

  return (
    <>
      <div className="crumb">
        <a href="#all">All Components</a>
        <span>/</span>
        <a href={'#' + slug(item.category)}>{item.category}</a>
        <span>/</span>
        <span>{item.group}</span>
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
              {variant.w} × {variant.h}px
            </span>
          )}
        </div>
        <div className="stage" id="stage" ref={stage} tabIndex={0} role="region" aria-label="Preview">
          <div>
            <FigmaSvg svg={variant.svg} scale={scale} />
          </div>
        </div>
      </div>
      {!item.ref && <CopyPrompt key={variant.node} item={item} text={promptFor(item, variant)} />}

      {variants.length > 1 && (
        <>
          <h2>All {variants.length} variants</h2>
          <div className="vs">
            {variants.map((v, i) => (
              <button
                key={v.node}
                className="v"
                aria-pressed={i === picked}
                onClick={() => {
                  setPicked(i);
                  stage.current.scrollIntoView({ block: 'nearest' });
                }}
              >
                <Preview variants={[v]} width={240} height={118} />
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
