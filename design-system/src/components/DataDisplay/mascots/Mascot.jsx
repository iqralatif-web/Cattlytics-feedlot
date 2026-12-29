// What the mascot buttons share: the button, the floating and the shadow under it. `view` is the square of the traced picture that is shown.
// `still` draws it as a plain picture that doesn't move, for use inside the chat.
export function Mascot({ name, view, fur, size = 72, label = 'Ask Cattlytics', still, children, ...props }) {
  const [x, y, side] = view;
  const Tag = still ? 'span' : 'button';
  return (
    <Tag className={`cl-mascot is-${name}`} {...(!still && { type: 'button', 'aria-label': label })} {...props}>
      <svg width={size} height={size} viewBox={[...view, side].join(' ')} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse className="cl-mascot-shadow" cx={x + side / 2} cy={y + side * .965} rx={side * .27} ry={side * .025} />
        <g className="cl-mascot-float"><g className="cl-mascot-body">
          {fur && <Fur src={fur} view={view} />}
          {children}
        </g></g>
      </svg>
    </Tag>
  );
}

export const Fur = ({ src, view: [x, y, side], ...props }) => <image href={src} x={x} y={y} width={side} height={side} {...props} />;

// A shiny black tube: glasses, eyelids and the headphone band. The lighter line is its reflection.
export const Tube = ({ d, width = 20, shadow = true }) => (
  <>
    {shadow && <path d={d} strokeWidth={width} transform={`translate(4 ${width * .7})`} stroke="var(--cl-primary-900)" opacity=".35" />}
    <path d={d} strokeWidth={width} stroke="var(--cl-black-900)" />
    <path d={d} strokeWidth={width * .16} transform={`translate(${-width * .1} ${-width * .18})`} stroke="var(--cl-black-600)" />
  </>
);

export const ring = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 1 ${2 * rx} 0a${rx} ${ry} 0 1 1 ${-2 * rx} 0Z`;

// Blinking shrinks the open eye away, which shows the closed lid behind it.
export const Eye = ({ x, y, rx, ry, turn = 0 }) => (
  <g transform={`rotate(${turn} ${x} ${y})`}>
    <Tube width={16} d={`M${x - rx * .75} ${y}Q${x} ${y + ry * .5} ${x + rx * .75} ${y}`} />
    <g className="cl-mascot-blink">
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="var(--cl-black-900)" />
      <ellipse cx={x + rx * .1} cy={y + ry * .5} rx={rx * .6} ry={ry * .36} fill="var(--cl-primary-700)" />
      <ellipse cx={x - rx * .15} cy={y - ry * .48} rx={rx * .4} ry={ry * .26} fill="#fff" />
    </g>
  </g>
);

export const BowTie = ({ d }) => (
  <g className="cl-mascot-bow">
    <path d={d} transform="translate(4 14)" fill="var(--cl-primary-900)" opacity=".35" />
    <path d={d} fill="var(--cl-black-900)" stroke="var(--cl-black-800)" strokeWidth="8" />
  </g>
);
