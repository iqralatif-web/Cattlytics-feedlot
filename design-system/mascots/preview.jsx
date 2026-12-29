import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MascotBunny, MascotFlower, MascotLogo, MascotLogoFilled, MascotProfessor, MascotStar } from '../src/components';
import { App } from '../src/templates/App.jsx';
import { SampleChatbot } from '../src/templates/SampleChatbot.jsx';
import '../src/templates/templates.css';
import './preview.css';

const variations = [['Logo Outline', MascotLogo], ['Logo Filled', MascotLogoFilled], ['Bunny', MascotBunny], ['Professor', MascotProfessor], ['Star', MascotStar], ['Flower', MascotFlower]];

function Preview() {
  const [picked, setPicked] = useState(0);
  const pick = (i, button) => {
    setPicked(i);
    // The chatbot is only on the dashboard.
    window.location.hash = 'dashboard';
    button.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  return (
    <>
      <nav className="variations" aria-label="Chatbot icons">
        {variations.map(([name, Mascot], i) => (
          <button key={name} type="button" aria-pressed={i === picked} onClick={(e) => pick(i, e.currentTarget)}>
            <i><Mascot still size={40} /></i>
            <span><b>Variation {i + 1}</b>{name}</span>
          </button>
        ))}
      </nav>
      <App chat={<SampleChatbot key={picked} mascot={variations[picked][1]} />} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<Preview />);
