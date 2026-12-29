import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MascotBunny, MascotFlower, MascotFrog, MascotLogo, MascotProfessor, MascotStar } from '../src/components';
import './preview.css';

const mascots = { Cattlytics: MascotLogo, Bunny: MascotBunny, Professor: MascotProfessor, Star: MascotStar, Flower: MascotFlower, Frog: MascotFrog };

function Preview() {
  const [name, setName] = useState('Cattlytics');
  const Floating = mascots[name];
  return (
    <main>
      <h1>Chatbot mascots</h1>
      <p>Select a mascot to see it float in the corner at its real size.</p>
      <ul>
        {Object.entries(mascots).map(([key, Button]) => (
          <li key={key}><Button size={160} label={`Show ${key} in the corner`} aria-pressed={key === name} onClick={() => setName(key)} />{key}</li>
        ))}
      </ul>
      <div className="corner"><Floating key={name} /></div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Preview />);
