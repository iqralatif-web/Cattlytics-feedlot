import bow from './rancher-bow.webp?inline';
import eyes from './rancher-eyes.webp?inline';
import hat from './rancher-hat.webp?inline';
import picture from './rancher.webp?inline';
import { Mascot, Part, Tube } from './Mascot.jsx';

const SQUARE = [0, 0, 314];

// The picture of the rancher in a speech bubble, cut into parts so that it tips its hat, blinks and wiggles its bow tie.
export const MascotRancher = (props) => (
  <Mascot name="rancher" view={[-6, -6, 326]} {...props}>
    <Part src={picture} view={SQUARE} />
    {[114.4, 199.2].map((x) => <Tube key={x} width={5} shadow={false} d={`M${x - 12} 160Q${x} 169 ${x + 12} 160`} />)}
    <Part className="cl-mascot-blink" src={eyes} view={SQUARE} />
    <Part className="cl-mascot-bow" src={bow} view={SQUARE} />
    <Part className="cl-mascot-hat" src={hat} view={SQUARE} />
  </Mascot>
);
