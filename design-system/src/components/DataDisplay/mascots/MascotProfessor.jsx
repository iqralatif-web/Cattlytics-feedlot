import fur from './professor.webp?inline';
import { BowTie, Eye, Mascot, ring, Tube } from './Mascot.jsx';

// Winks, and pushes its glasses up.
export const MascotProfessor = (props) => (
  <Mascot name="professor" view={[495, 180, 900]} fur={fur} {...props}>
    <Tube d="M776 590Q815 530 868 572" />
    <Eye x={1022} y={513} rx={38} ry={56} turn={-8} />
    <g className="cl-mascot-glasses">
      <Tube width={18} d="M690 585L632 568Q606 564 602 588" />
      <Tube width={18} d="M1148 484L1196 474" />
      <Tube width={16} d="M914 545Q928 530 942 530" />
      <g transform="rotate(-12 802 570)"><Tube width={22} d={ring(802, 570, 110, 126)} /></g>
      <g transform="rotate(-12 1045 510)"><Tube width={22} d={ring(1045, 510, 104, 126)} /></g>
    </g>
    <BowTie d="M770 830Q770 798 808 800C880 815 950 860 1000 862C1060 850 1130 805 1200 792Q1236 790 1238 825L1232 930Q1226 970 1184 966C1120 950 1060 895 1000 890C950 910 900 950 850 970Q790 985 778 945Z" />
  </Mascot>
);
