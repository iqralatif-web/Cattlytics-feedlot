import ears from './calf-ears.webp?inline';
import fur from './calf.webp?inline';
import pale from './calf-pale.webp?inline';
import { Eye, Fur, Mascot, Tube } from './Mascot.jsx';

const VIEW = [0, 0, 900];

// Flicks its ears, which swings its ear tag, and blinks.
export const MascotCalf = (props) => (
  <Mascot name="calf" view={VIEW} {...props}>
    <g className="cl-mascot-ears">
      <Fur src={ears} view={VIEW} />
      <g className="cl-mascot-tag">
        <rect x="712" y="352" width="140" height="164" rx="30" fill="var(--cl-secondary-600)" stroke="var(--cl-secondary-800)" strokeWidth="10" />
        <circle cx="782" cy="388" r="15" fill="var(--cl-black-900)" />
        <path d="M752 440H812M752 474H812" stroke="var(--cl-black-900)" strokeWidth="14" />
      </g>
    </g>
    <Fur src={fur} view={VIEW} />
    <Fur src={pale} view={VIEW} />
    <Eye x={345} y={385} rx={42} ry={58} />
    <Eye x={555} y={385} rx={42} ry={58} />
    <ellipse cx="372" cy="628" rx="24" ry="32" fill="var(--cl-primary-900)" />
    <ellipse cx="528" cy="628" rx="24" ry="32" fill="var(--cl-primary-900)" />
    <Tube width={16} shadow={false} d="M400 716Q450 746 500 716" />
  </Mascot>
);
