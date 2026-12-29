import brim from './hat-brim.webp?inline';
import crown from './hat-crown.webp?inline';
import fur from './rancher.webp?inline';
import { Eye, Fur, Mascot } from './Mascot.jsx';

const VIEW = [35, 25, 860];

// Tips its little hat, which has a sprout on top, and blinks.
export const MascotRancher = (props) => (
  <Mascot name="rancher" view={VIEW} fur={fur} {...props}>
    <Eye x={345} y={590} rx={42} ry={58} />
    <Eye x={555} y={590} rx={42} ry={58} />
    <g className="cl-mascot-hat">
      <ellipse cx="562" cy="352" rx="176" ry="46" transform="rotate(20 562 352)" fill="var(--cl-primary-900)" opacity=".35" />
      <g className="cl-mascot-sprout" fill="var(--cl-primary-800)">
        <path d="M634 190Q646 160 640 132" stroke="var(--cl-primary-800)" strokeWidth="16" />
        <ellipse cx="612" cy="98" rx="24" ry="48" transform="rotate(-28 612 98)" />
        <ellipse cx="688" cy="116" rx="48" ry="24" transform="rotate(-18 688 116)" />
      </g>
      <Fur src={crown} view={VIEW} />
      <path d="M634 176Q548 202 512 270M634 176Q682 250 666 344" stroke="var(--cl-primary-400)" strokeWidth="7" />
      <Fur src={brim} view={VIEW} />
    </g>
  </Mascot>
);
