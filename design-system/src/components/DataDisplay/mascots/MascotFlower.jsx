import fur from './flower.webp?inline';
import { Fur, Mascot, ring, Tube } from './Mascot.jsx';

const VIEW = [340, 190, 940];

// Turns its petals slowly while its monocle bounces.
export const MascotFlower = (props) => (
  <Mascot name="flower" view={VIEW} {...props}>
    <Fur className="cl-mascot-petals" src={fur} view={VIEW} />
    <Tube d="M608 570Q665 582 705 540" />
    <Tube d="M808 512Q865 526 900 486" />
    <g className="cl-mascot-monocle">
      <Tube width={22} d={ring(855, 492, 104, 100)} />
      <Tube width={18} d="M955 455C985 530 1020 680 1096 668Q1125 664 1140 648" />
    </g>
  </Mascot>
);
