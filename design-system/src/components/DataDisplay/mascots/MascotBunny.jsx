import ears from './bunny-ears.webp?inline';
import fur from './bunny.webp?inline';
import { Fur, Mascot, Tube } from './Mascot.jsx';

const VIEW = [15, 10, 880];

// Listens to music: nods to the beat and wiggles its ears.
export const MascotBunny = (props) => (
  <Mascot name="bunny" view={VIEW} {...props}>
    <Fur className="cl-mascot-ears" src={ears} view={VIEW} />
    <Fur src={fur} view={VIEW} />
    <Tube shadow={false} width={42} d="M116 500C96 262 285 136 470 137C650 140 768 262 782 440" />
    {[[126, 570, 64, 118], [780, 505, 58, 112]].map(([x, y, rx, ry]) => (
      <g key={x} transform={`rotate(-8 ${x} ${y})`}>
        <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="var(--cl-black-900)" />
        <ellipse cx={x - rx * .25} cy={y - ry * .4} rx={rx * .35} ry={ry * .3} fill="var(--cl-black-700)" />
      </g>
    ))}
    <Tube d="M300 478L340 484Q396 514 428 466" />
    <Tube d="M508 438Q562 464 592 406L612 376" />
  </Mascot>
);
