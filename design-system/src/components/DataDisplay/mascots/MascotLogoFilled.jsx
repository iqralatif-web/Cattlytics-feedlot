import head from './logo-head.webp?inline';
import horns from './logo-horns.webp?inline';
import { Eye, Fur, Mascot } from './Mascot.jsx';

const VIEW = [-38, -85, 950];

// The Cattlytics mark as one solid head with the horns on top: hops, wiggles its horns and blinks.
export const MascotLogoFilled = (props) => (
  <Mascot name="logo-filled" view={VIEW} {...props}>
    <Fur src={head} view={VIEW} />
    <Fur className="cl-mascot-horns" src={horns} view={VIEW} />
    <g className="cl-mascot-look">
      <Eye x={330} y={530} rx={48} ry={66} />
      <Eye x={544} y={530} rx={48} ry={66} />
    </g>
  </Mascot>
);
