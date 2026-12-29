import brim from './hat-brim.webp?inline';
import crown from './hat-crown.webp?inline';
import fur from './rancher.webp?inline';
import { Eye, Fur, Mascot, ring, Tube } from './Mascot.jsx';

const VIEW = [35, 25, 860];

// Tips its little hat, which has a sprout on top, pushes its glasses up and blinks.
export const MascotRancher = (props) => (
  <Mascot name="rancher" view={VIEW} fur={fur} {...props}>
    <Eye x={340} y={590} rx={42} ry={58} />
    <Eye x={560} y={590} rx={42} ry={58} />
    <g className="cl-mascot-glasses">
      <Tube width={20} d="M432 584Q450 566 468 584" />
      <Tube width={18} d="M248 580L166 562M652 580L734 562" />
      <Tube width={24} d={ring(340, 590, 92, 92)} />
      <Tube width={24} d={ring(560, 590, 92, 92)} />
    </g>
    <g className="cl-mascot-hat">
      <ellipse cx="562" cy="352" rx="150" ry="46" transform="rotate(20 562 352)" fill="var(--cl-primary-900)" opacity=".35" />
      <g className="cl-mascot-sprout" fill="var(--cl-primary-800)">
        <path d="M634 190Q646 160 640 132" stroke="var(--cl-primary-800)" strokeWidth="16" />
        <ellipse cx="612" cy="98" rx="24" ry="48" transform="rotate(-28 612 98)" />
        <ellipse cx="688" cy="116" rx="48" ry="24" transform="rotate(-18 688 116)" />
      </g>
      <Fur src={crown} view={VIEW} />
      <path d="M634 178Q560 206 528 276M634 178Q672 250 654 340" stroke="var(--cl-primary-400)" strokeWidth="7" />
      <Fur src={brim} view={VIEW} />
    </g>
  </Mascot>
);
