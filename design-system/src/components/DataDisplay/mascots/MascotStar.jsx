import fur from './star.webp?inline';
import { Eye, Mascot, Tube } from './Mascot.jsx';

// Sways from side to side and winks.
export const MascotStar = (props) => (
  <Mascot name="star" view={[1080, 200, 1100]} fur={fur} {...props}>
    <Tube width={27} d="M1497 604Q1550 560 1600 638" />
    <Eye x={1769} y={653} rx={45} ry={62} turn={5} />
  </Mascot>
);
