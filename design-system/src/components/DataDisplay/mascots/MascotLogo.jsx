import arm from './logo-arm.webp?inline';
import bubble from './logo-bubble.webp?inline';
import bust from './logo-bust.webp?inline';
import face from './logo-face.webp?inline';
import full from './logo-full.webp?inline';
import horns from './logo-horns.webp?inline';
import legs from './logo-legs.webp?inline';
import ring from './logo-ring.webp?inline';
import wave from './logo-wave.webp?inline';
import { Eye, Part, Mascot } from './Mascot.jsx';

const VIEW = [-38, -85, 950];
const FULL = [-230, -75, 1340];
const BUBBLE = [-25, -10, 1620];

const Head = () => (
  <>
    <Part src={face} view={VIEW} />
    <Part src={ring} view={VIEW} />
    <Part className="cl-mascot-horns" src={horns} view={VIEW} />
    <g className="cl-mascot-look">
      <Eye x={342} y={510} rx={44} ry={60} />
      <Eye x={532} y={510} rx={44} ry={60} />
    </g>
  </>
);

// The Cattlytics mark as a smooth toy: wiggles its horns, looks around and blinks.
export const MascotLogo = (props) => <Mascot name="logo" view={VIEW} {...props}><Head /></Mascot>;

// The same head on a body with arms and legs, waving.
export const MascotLogoFull = (props) => (
  <Mascot name="logo-full" view={FULL} {...props}>
    <Part src={legs} view={FULL} />
    <Part src={arm} view={FULL} />
    <Part className="cl-mascot-wave" style={{ transformOrigin: '79% 54%' }} src={wave} view={FULL} />
    <Part src={full} view={FULL} />
    <Head />
  </Mascot>
);

// The same head in a speech bubble.
export const MascotLogoBubble = (props) => (
  <Mascot name="logo-bubble" view={BUBBLE} {...props}>
    <circle cx="785" cy="785" r="690" fill="var(--cl-primary-50)" />
    <path d="M238 1230L215 1470L570 1450Z" fill="var(--cl-primary-700)" />
    <Part src={bust} view={BUBBLE} />
    <g transform="translate(326 290) scale(1.05)"><Head /></g>
    <Part src={bubble} view={BUBBLE} />
  </Mascot>
);
