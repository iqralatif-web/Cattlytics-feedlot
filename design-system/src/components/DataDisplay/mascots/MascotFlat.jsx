import { useId } from 'react';
import { Eye, Mascot } from './Mascot.jsx';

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
// Points on the bubble's circle, at angles in degrees.
const round = (r, angles) => angles.map((a) => [785 + r * Math.cos(a * Math.PI / 180), 785 + r * Math.sin(a * Math.PI / 180)]);
const bubble = smooth([...round(708, Array.from({ length: 33 }, (_, i) => 142 + i * 10.1)), [410, 1412], [205, 1478], [238, 1310]]);
// The speech bubble around a character, which is cut off at its edge.
const Bubble = ({ paper, line, width, children }) => (
  <>
    <Flat d={bubble} fill={paper}>{children}</Flat>
    <path d={bubble} stroke={line} strokeWidth={width} />
  </>
);

const moss = { fill: '#6cab70', shade: '#528c57', by: 20 };
const straw = { fill: '#d6b48a', shade: '#b8925f', by: 14 };
const RANCHER = [-75, 85, 1720];
// These outlines are the same as the smooth rancher's in mascots/draw.mjs. The full figure is in the pixels of the picture it was traced from.
const figure = {
  body: smooth([[322, 182], [388, 192], [440, 224], [474, 282], [491, 350], [501, 430], [501, 500], [482, 552], [440, 586], [384, 602], [322, 606], [260, 602], [204, 586], [162, 552], [143, 500], [143, 430], [153, 350], [170, 282], [204, 224], [256, 192]]),
  legs: smooth([[172, 520], [182, 580], [188, 626], [203, 649], [246, 656], [286, 650], [300, 630], [302, 600], [322, 584], [342, 600], [344, 630], [358, 650], [398, 656], [441, 649], [456, 626], [462, 580], [472, 520], [322, 490]]),
  arm: smooth([[185, 372], [190, 430], [152, 468], [130, 498], [126, 518], [117, 522], [110, 514], [103, 528], [85, 532], [69, 518], [68, 490], [84, 450], [112, 408], [146, 380]]),
  wave: smooth([[470, 392], [500, 374], [516, 358], [509, 338], [521, 324], [534, 330], [540, 342], [554, 321], [574, 319], [586, 338], [581, 374], [562, 406], [530, 432], [494, 450], [470, 446]]),
};
const bust = smooth([[785, 376], [980, 408], [1145, 535], [1245, 740], [1290, 980], [1300, 1200], ...round(705, [45, 60, 75, 90, 105, 120, 135]), [270, 1200], [280, 980], [325, 740], [425, 535], [590, 408]]);

const RancherEars = () => [352, 1220].map((x) => <Flat key={x} d={oval(x, 600, 118, 122)} {...moss} />);
const InnerEars = () => [356, 1216].map((x) => <circle key={x} cx={x} cy="606" r="66" fill="#3f7344" />);
const RancherFace = () => (
  <>
    {[572, 998].map((x) => <Eye key={x} x={x} y={800} rx={76} ry={84} glow="var(--cl-black-800)" />)}
    <path d="M708 862Q785 892 862 862Q858 958 785 958Q712 958 708 862Z" fill="#6b2320" stroke="#2f5a2c" strokeWidth="12" />
    <path d="M734 932Q785 886 836 932Q816 952 785 952Q754 952 734 932Z" fill="#e2675f" />
    <ellipse cx="945" cy="490" rx="205" ry="44" transform="rotate(17 945 490)" fill={moss.shade} />
    <g className="cl-mascot-hat">
      <Flat d={smooth([[815, 350], [850, 268], [890, 214], [940, 200], [990, 238], [1055, 238], [1104, 262], [1124, 330], [1128, 440], [1000, 440], [850, 390]])} {...straw} />
      <path d="M812 340Q940 430 1128 420" stroke="#1c4a37" strokeWidth="44" strokeLinecap="butt" />
      <Flat d={smooth([[706, 288], [738, 264], [778, 292], [850, 372], [980, 424], [1112, 436], [1190, 404], [1226, 424], [1204, 484], [1130, 512], [1030, 514], [920, 488], [826, 434], [746, 370], [710, 328]])} {...straw} />
    </g>
  </>
);

export const MascotRancherFlat = (props) => (
  <Mascot name="rancher-flat" view={RANCHER} {...props}>
    <RancherEars />
    <InnerEars />
    <g transform="translate(-148.6 -157.2) scale(2.918)">
      {[['legs', 0], ['arm', -8], ['wave', 8]].map(([part, shadow]) => (
        <g key={part} className={part === 'wave' ? 'cl-mascot-wave' : undefined} style={{ transformOrigin: '10% 90%' }}>
          <Flat d={figure[part]} {...moss} by={7}>
            <path d={figure.body} transform={`translate(${shadow} 9)`} fill={moss.shade} />
            {/* Keeps the shadow tone off the thumb. */}
            {part === 'wave' && <circle cx="521" cy="338" r="16" fill={moss.fill} />}
          </Flat>
        </g>
      ))}
      <Flat d={figure.body} {...moss} by={7} />
    </g>
    <RancherFace />
  </Mascot>
);
export const MascotRancherFlatBubble = (props) => (
  <Mascot name="rancher-flat-bubble" view={BUBBLE} {...props}>
    <Bubble paper="#eee7da" line={moss.shade} width={94}>
      <path d="M238 1230L215 1470L570 1450Z" fill="#437845" />
      <RancherEars />
      <InnerEars />
      <Flat d={bust} {...moss} />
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
    <Bubble paper="var(--cl-primary-50)" line="var(--cl-primary-600)" width={80}>
      <Flat d={both(785, [[0, 1140], [180, 1165], [285, 1240], [335, 1360], [350, 1560], [0, 1600]])} {...green(400, 24)}><ellipse cx="785" cy="878" rx="437" ry="403" fill="var(--cl-primary-500)" /></Flat>
      <g transform="translate(85 284) scale(1.4)"><LogoHead /></g>
    </Bubble>
  </Mascot>
);
