import arm from './simple-arm.webp?inline';
import bubble from './simple-bubble.webp?inline';
import brim from './simple-brim.webp?inline';
import crown from './simple-crown.webp?inline';
import ears from './simple-ears.webp?inline';
import full from './simple-full.webp?inline';
import legs from './simple-legs.webp?inline';
import wave from './simple-wave.webp?inline';
import body from './simple.webp?inline';
import { Eye, Mascot, Part } from './Mascot.jsx';

const VIEW = [-25, -10, 1620];
const FULL = [-75, 85, 1720];

const Ears = () => (
  <>
    <Part src={ears} view={VIEW} />
    <g fill="#336235"><circle cx="356" cy="606" r="66" /><circle cx="1216" cy="606" r="66" /></g>
  </>
);
const Face = () => (
  <>
    <Eye x={572} y={800} rx={76} ry={84} glow="var(--cl-black-800)" />
    <Eye x={998} y={800} rx={76} ry={84} glow="var(--cl-black-800)" />
    <path d="M708 862Q785 892 862 862Q858 958 785 958Q712 958 708 862Z" fill="#6b2320" stroke="#2f5a2c" strokeWidth="12" strokeLinejoin="round" />
    <path d="M734 932Q785 886 836 932Q816 952 785 952Q754 952 734 932Z" fill="#e2675f" />
    <ellipse cx="945" cy="490" rx="205" ry="44" transform="rotate(17 945 490)" fill="#224923" opacity=".4" />
    <g className="cl-mascot-hat">
      <Part src={crown} view={VIEW} />
      <path d="M812 340Q940 430 1128 420" stroke="#1c3f31" strokeWidth="44" strokeLinecap="butt" />
      <Part src={brim} view={VIEW} />
    </g>
  </>
);

// The rancher without its fur, in the colours of its picture: a hat, ears, eyes and a smile in a speech bubble. Tips its hat and blinks.
export const MascotRancherSimple = (props) => (
  <Mascot name="rancher-simple" view={VIEW} {...props}>
    <circle cx="785" cy="785" r="690" fill="#eee7da" />
    <path d="M238 1230L215 1470L570 1450Z" fill="#437845" />
    <Ears />
    <Part src={body} view={VIEW} />
    <Part src={bubble} view={VIEW} />
    <Face />
  </Mascot>
);

// The whole character, out of its bubble and waving.
export const MascotRancherSimpleFull = (props) => (
  <Mascot name="rancher-simple-full" view={FULL} {...props}>
    <Ears />
    <Part src={legs} view={FULL} />
    <Part src={arm} view={FULL} />
    <Part className="cl-mascot-wave" style={{ transformOrigin: '79% 57%' }} src={wave} view={FULL} />
    <Part src={full} view={FULL} />
    <Face />
  </Mascot>
);
