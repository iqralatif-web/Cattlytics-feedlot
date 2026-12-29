import fur from './frog.webp?inline';
import { BowTie, Mascot, Tube } from './Mascot.jsx';

// Hops, looks around and blinks with both eyes.
export const MascotFrog = (props) => (
  <Mascot name="frog" view={[915, 95, 790]} fur={fur} {...props}>
    {[[1118, 248], [1450, 288]].map(([x, y]) => (
      <g key={x}>
        <Tube width={16} d={`M${x - 52} ${y}Q${x} ${y + 36} ${x + 52} ${y}`} />
        <g className="cl-mascot-blink">
          <circle cx={x} cy={y} r="75" fill="#fff" />
          <g className="cl-mascot-look">
            <circle cx={x} cy={y} r="52" fill="var(--cl-black-900)" />
            <ellipse cx={x + 4} cy={y + 26} rx="30" ry="17" fill="var(--cl-primary-800)" />
            <circle cx={x - 16} cy={y - 24} r="12" fill="#fff" />
          </g>
        </g>
      </g>
    ))}
    <BowTie d="M1235 710C1290 700 1350 675 1405 660Q1448 655 1450 700L1440 795Q1432 838 1392 828C1335 800 1290 756 1235 752C1180 752 1120 762 1060 766Q1018 766 1020 726L1034 628Q1042 590 1078 600C1130 625 1180 690 1235 710Z" />
  </Mascot>
);
