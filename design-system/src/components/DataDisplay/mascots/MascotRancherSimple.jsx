import bubble from './simple-bubble.webp?inline';
import bow from './simple-bow.webp?inline';
import brim from './simple-brim.webp?inline';
import crown from './simple-crown.webp?inline';
import ears from './simple-ears.webp?inline';
import body from './simple.webp?inline';
import { Eye, Mascot, Part } from './Mascot.jsx';

const VIEW = [-25, -10, 1620];

// The rancher without its fur: a hat, ears, eyes and a bow tie in a speech bubble. Tips its hat, wiggles its bow tie and blinks.
export const MascotRancherSimple = (props) => (
  <Mascot name="rancher-simple" view={VIEW} {...props}>
    <circle cx="785" cy="785" r="690" fill="var(--cl-primary-50)" />
    <path d="M238 1230L215 1470L570 1450Z" fill="var(--cl-primary-700)" />
    <Part src={ears} view={VIEW} />
    <g fill="var(--cl-primary-800)"><circle cx="356" cy="606" r="66" /><circle cx="1216" cy="606" r="66" /></g>
    <Part src={body} view={VIEW} />
    <Part src={bubble} view={VIEW} />
    <Eye x={572} y={800} rx={76} ry={84} glow="var(--cl-black-800)" />
    <Eye x={998} y={800} rx={76} ry={84} glow="var(--cl-black-800)" />
    <g className="cl-mascot-bow">
      <Part src={bow} view={VIEW} />
      <rect x="744" y="1060" width="82" height="106" rx="20" fill="var(--cl-primary-900)" />
    </g>
    <ellipse cx="945" cy="490" rx="205" ry="44" transform="rotate(17 945 490)" fill="var(--cl-primary-900)" opacity=".35" />
    <g className="cl-mascot-hat">
      <Part src={crown} view={VIEW} />
      <path d="M812 340Q940 430 1128 420" stroke="var(--cl-primary-900)" strokeWidth="44" strokeLinecap="butt" />
      <Part src={brim} view={VIEW} />
    </g>
  </Mascot>
);
