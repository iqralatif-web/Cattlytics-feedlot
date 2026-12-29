import brim from './hat-brim.webp?inline';
import crown from './hat-crown.webp?inline';
import fur from './rancher.webp?inline';
import { Eye, Fur, Mascot } from './Mascot.jsx';

const VIEW = [0, 0, 900];
const MOUSTACHE = 'M450 672C410 640 330 650 290 700C272 724 250 726 232 714C250 784 372 792 450 728C528 792 650 784 668 714C650 726 628 724 610 700C570 650 490 640 450 672Z';

// Tips its hat, wiggles its moustache and blinks.
export const MascotRancher = (props) => (
  <Mascot name="rancher" view={VIEW} fur={fur} {...props}>
    <Eye x={345} y={568} rx={42} ry={58} />
    <Eye x={555} y={568} rx={42} ry={58} />
    <g className="cl-mascot-moustache">
      <path d={MOUSTACHE} transform="translate(4 14)" fill="var(--cl-primary-900)" opacity=".35" />
      <path d={MOUSTACHE} fill="var(--cl-black-900)" />
    </g>
    <g className="cl-mascot-hat">
      <Fur src={crown} view={VIEW} />
      <path d="M244 340Q450 424 656 340" stroke="var(--cl-primary-300)" strokeWidth="46" strokeLinecap="butt" />
      <Fur src={brim} view={VIEW} />
    </g>
  </Mascot>
);
