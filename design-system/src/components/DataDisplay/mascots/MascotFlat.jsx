import { useId } from 'react';
import { Mascot } from './Mascot.jsx';

// The logo character and the simple rancher in flat 2D: one colour and one shadow tone for each part, and no pictures.

// A closed curve through the points.
const smooth = (points) => {
  const at = (i) => points[(i + points.length) % points.length];
  return `M${at(0)}${points.map((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c}`;
  }).join('')}Z`;
};
// The same outline on both sides of x, from the top down. The points are half widths.
const both = (x, half) => smooth([...half.map(([w, y]) => [x + w, y]), ...half.slice(1, -1).reverse().map(([w, y]) => [x - w, y])]);
const oval = (x, y, rx, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 1 ${rx * 2} 0a${rx} ${ry} 0 1 1 ${-rx * 2} 0Z`;
// A limb with round ends, along a curve from a past b to c. Each end is [x, y, radius].
const tube = ([ax, ay, ar], [bx, by], [cx, cy, cr]) => {
  const side = (s) => Array.from({ length: 21 }, (_, i) => {
    const t = i / 20, r = s * (ar + (cr - ar) * t);
    const dx = (1 - t) * (bx - ax) + t * (cx - bx), dy = (1 - t) * (by - ay) + t * (cy - by), l = Math.hypot(dx, dy);
    return `${(1 - t) ** 2 * ax + 2 * t * (1 - t) * bx + t * t * cx + dy / l * r} ${(1 - t) ** 2 * ay + 2 * t * (1 - t) * by + t * t * cy - dx / l * r}`;
  });
  return `M${side(1).join('L')}A${cr} ${cr} 0 0 1 ${side(-1).reverse().join('L')}A${ar} ${ar} 0 0 1 ${side(1)[0]}Z`;
};
const leg = (x, top, bottom, w) => `M${x - w * .8} ${top}L${x - w} ${bottom - w * .75}C${x - w * 1.06} ${bottom - w * .1} ${x - w * .7} ${bottom} ${x} ${bottom}S${x + w * 1.06} ${bottom - w * .1} ${x + w} ${bottom - w * .75}L${x + w * .8} ${top}Z`;

// A shape with its shadow tone along the right and lower edge. Children are cut off at its outline.
function Flat({ d, fill, shade, by = 0, children }) {
  const id = useId();
  return (
    <g clipPath={`url(#${id})`}>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={shade ?? fill} />
      {shade && <path d={d} fill={fill} transform={`translate(${-by} ${-by})`} />}
      {children}
    </g>
  );
}

const FlatEye = ({ x, y, rx, ry }) => (
  <g>
    <path d={`M${x - rx * .8} ${y}Q${x} ${y + ry * .6} ${x + rx * .8} ${y}`} stroke="var(--cl-black-900)" strokeWidth={rx * .28} />
    <g className="cl-mascot-blink">
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="var(--cl-black-900)" />
      <circle cx={x - rx * .25} cy={y - ry * .38} r={rx * .34} fill="#fff" />
      <circle cx={x + rx * .3} cy={y + ry * .42} r={rx * .16} fill="#fff" />
    </g>
  </g>
);

const BUBBLE = [-25, -10, 1620];
const bubble = smooth([...Array.from({ length: 33 }, (_, i) => (142 + i * 10.1) * Math.PI / 180).map((a) => [785 + 708 * Math.cos(a), 785 + 708 * Math.sin(a)]), [410, 1412], [205, 1478], [238, 1310]]);
// The speech bubble around a character, which is cut off at its edge.
const Bubble = ({ paper, line, children }) => (
  <>
    <Flat d={bubble} fill={paper}>{children}</Flat>
    <path d={bubble} stroke={line} strokeWidth="80" />
  </>
);

const moss = { fill: '#6cab70', shade: '#528c57', by: 26 };
const straw = { fill: '#d6b48a', shade: '#b8925f', by: 14 };
const RANCHER = [-85, 40, 1740];
const rancherBody = 'M785 376C1080 376 1190 660 1190 1040C1190 1330 1040 1488 785 1488S380 1330 380 1040C380 660 490 376 785 376Z';

const RancherEars = ({ out }) => [785 - out, 785 + out].map((x) => <Flat key={x} d={oval(x, 600, 118)} {...moss}><circle cx={x} cy="606" r="66" fill="#3f7344" /></Flat>);
const RancherFace = () => (
  <>
    <FlatEye x={572} y={800} rx={72} ry={82} />
    <FlatEye x={998} y={800} rx={72} ry={82} />
    <Flat d="M700 860Q785 892 870 860Q866 970 785 970Q704 970 700 860Z" fill="#6b2320"><ellipse cx="785" cy="972" rx="58" ry="44" fill="#e2675f" /></Flat>
    <g className="cl-mascot-hat">
      <Flat d={smooth([[815, 350], [850, 268], [890, 214], [940, 200], [990, 238], [1055, 238], [1104, 262], [1124, 330], [1128, 440], [1000, 440], [850, 390]])} {...straw}>
        <path d="M800 336Q940 430 1140 420" stroke="#1c4a37" strokeWidth="46" />
      </Flat>
      <Flat d={smooth([[706, 288], [738, 264], [778, 292], [850, 372], [980, 424], [1112, 436], [1190, 404], [1226, 424], [1204, 484], [1130, 512], [1030, 514], [920, 488], [826, 434], [746, 370], [710, 328]])} {...straw} />
    </g>
  </>
);
const RancherHead = ({ d }) => <Flat d={d} {...moss}><ellipse cx="935" cy="490" rx="215" ry="50" transform="rotate(17 935 490)" fill={moss.shade} /></Flat>;

export const MascotRancherFlat = (props) => (
  <Mascot name="rancher-flat" view={RANCHER} {...props}>
    <RancherEars out={407} />
    {[625, 945].map((x) => <Flat key={x} d={leg(x, 1340, 1702, 108)} {...moss}><path d={rancherBody} transform="translate(0 34)" fill={moss.shade} /></Flat>)}
    <Flat d={tube([440, 1000, 66], [245, 1070], [230, 1290, 84])} {...moss} />
    <g className="cl-mascot-wave" style={{ transformOrigin: '10% 90%' }}>
      <path d={tube([1390, 930, 40], [1335, 890], [1318, 812, 37])} fill={moss.fill} />
      <Flat d={tube([1120, 1020, 66], [1430, 1080], [1452, 800, 88])} {...moss} />
    </g>
    <RancherHead d={rancherBody} />
    <RancherFace />
  </Mascot>
);
export const MascotRancherFlatBubble = (props) => (
  <Mascot name="rancher-flat-bubble" view={BUBBLE} {...props}>
    <Bubble paper="#f3ecdf" line={moss.shade}>
      <RancherEars out={430} />
      <RancherHead d="M785 376C1130 376 1255 720 1255 1300V1600H315V1300C315 720 440 376 785 376Z" />
    </Bubble>
    <RancherFace />
  </Mascot>
);

const green = (n, by = 16) => ({ fill: `var(--cl-primary-${n})`, shade: `var(--cl-primary-${n + 100})`, by });
const LOGO = [-70, 5, 1140];
const logoBody = both(500, [[0, 640], [90, 670], [128, 750], [146, 840], [140, 915], [100, 968], [0, 984]]);
const horns = 'M164 64C108 190 190 410 500 410S892 190 836 64A18 18 0 0 0 802 70C790 226 690 322 500 322S210 226 198 70A18 18 0 0 0 164 64Z';

const LogoHead = () => (
  <>
    <Flat d={oval(500, 400, 312, 288)} {...green(500)}><path d={horns} transform="translate(0 22)" fill="var(--cl-primary-600)" /></Flat>
    <Flat d={oval(500, 424, 236, 212)} fill="var(--cl-primary-100)"><path d={horns} transform="translate(0 22)" fill="var(--cl-primary-200)" /></Flat>
    <g className="cl-mascot-horns"><Flat d={horns} {...green(700, 14)} /></g>
    <FlatEye x={408} y={506} rx={38} ry={46} />
    <FlatEye x={592} y={506} rx={38} ry={46} />
    <path d="M466 556Q500 592 534 556" stroke="var(--cl-primary-900)" strokeWidth="12" />
  </>
);

export const MascotLogoFlat = (props) => (
  <Mascot name="logo-flat" view={LOGO} {...props}>
    {[432, 568].map((x) => <Flat key={x} d={leg(x, 900, 1088, 56)} {...green(400)}><path d={logoBody} transform="translate(0 20)" fill="var(--cl-primary-500)" /></Flat>)}
    <Flat d={tube([420, 740, 34], [300, 770], [292, 885, 46])} {...green(400)} />
    <g className="cl-mascot-wave" style={{ transformOrigin: '10% 90%' }}>
      <path d={tube([768, 732, 20], [736, 708], [728, 668, 20])} fill="var(--cl-primary-400)" />
      <Flat d={tube([590, 750, 34], [770, 800], [800, 664, 48])} {...green(400)} />
    </g>
    <Flat d={logoBody} {...green(400)}><ellipse cx="500" cy="424" rx="312" ry="288" fill="var(--cl-primary-500)" /></Flat>
    <LogoHead />
  </Mascot>
);
export const MascotLogoFlatBubble = (props) => (
  <Mascot name="logo-flat-bubble" view={BUBBLE} {...props}>
    <Bubble paper="var(--cl-primary-50)" line="var(--cl-primary-600)">
      <Flat d={both(785, [[0, 1140], [180, 1165], [285, 1240], [335, 1360], [350, 1560], [0, 1600]])} {...green(400, 24)}><ellipse cx="785" cy="878" rx="437" ry="403" fill="var(--cl-primary-500)" /></Flat>
      <g transform="translate(85 284) scale(1.4)"><LogoHead /></g>
    </Bubble>
  </Mascot>
);
