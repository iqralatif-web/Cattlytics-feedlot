import { createRoot } from 'react-dom/client';
import { MascotBunny, MascotFlower, MascotLogo, MascotLogoFilled, MascotProfessor, MascotStar } from '../src/components';
import { SampleChatbot } from '../src/templates/SampleChatbot.jsx';
import './preview.css';

const mascots = { 'Logo Outline': MascotLogo, 'Logo Filled': MascotLogoFilled, Bunny: MascotBunny, Professor: MascotProfessor, Star: MascotStar, Flower: MascotFlower };

createRoot(document.getElementById('root')).render(
  <main>
    <h1>AI Chatbot mascots</h1>
    <ul>
      {Object.entries(mascots).map(([name, mascot]) => (
        <li key={name}><h2>{name}</h2><SampleChatbot mascot={mascot} defaultOpen defaultQuestion="Which animals are pregnant?" /></li>
      ))}
    </ul>
  </main>,
);
