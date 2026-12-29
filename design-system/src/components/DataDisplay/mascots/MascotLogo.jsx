import face from './logo-face.webp?inline';
import horns from './logo-horns.webp?inline';
import ring from './logo-ring.webp?inline';
import { Eye, Fur, Mascot } from './Mascot.jsx';

const VIEW = [-38, -85, 950];

// The Cattlytics mark as a smooth toy: wiggles its horns, looks around and blinks.
export const MascotLogo = (props) => (
  <Mascot name="logo" view={VIEW} {...props}>
    <Fur src={face} view={VIEW} />
    <Fur src={ring} view={VIEW} />
    <Fur className="cl-mascot-horns" src={horns} view={VIEW} />
    <g className="cl-mascot-look">
      <Eye x={342} y={510} rx={44} ry={60} />
      <Eye x={532} y={510} rx={44} ry={60} />
    </g>
  </Mascot>
);
