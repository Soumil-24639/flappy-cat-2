
import React, { useState } from 'react';
import type { Screen } from '../../types';
import Button from '../../components/Button';

interface HowToPlayScreenProps {
  onNavigate: (screen: Screen) => void;
}

const pages = [
  {
    title: 'Flap to Fly!',
    content: 'Tap the screen or press the Spacebar to make your cat flap its wings. Navigate through the gaps in the yarn towers to score points.',
    icon: '👆'
  },
  {
    title: 'Scoring',
    content: 'You get +1 point for each tower you pass. Collect the floating fish treats for a bonus of +3 points!',
    icon: '🐟'
  },
  {
    title: 'Power-ups',
    content: 'Grab special items! Catnip Zoom (Z) slows down time. Nine Lives (9) gives you a one-hit shield.',
    icon: '✨'
  },
  {
    title: 'Unlock Skins',
    content: 'The more you score, the more total points you accumulate. Reach score milestones to unlock new, adorable cat skins!',
    icon: '👕'
  }
];

const HowToPlayScreen: React.FC<HowToPlayScreenProps> = ({ onNavigate }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => setCurrentPage(p => Math.min(p + 1, pages.length - 1));
  const prevPage = () => setCurrentPage(p => Math.max(p - 1, 0));

  const page = pages[currentPage];

  return (
    <div className="w-full h-full flex flex-col p-6 bg-sky-day dark:bg-sky-night text-slate-700 dark:text-white">
      <header className="text-center mb-4">
        <h1 className="text-4xl font-extrabold">How to Play</h1>
      </header>
      <main className="flex-grow flex flex-col justify-center items-center text-center bg-white/30 dark:bg-slate-700/50 p-6 rounded-2xl">
        <div className="text-6xl mb-4">{page.icon}</div>
        <h2 className="text-3xl font-bold mb-2">{page.title}</h2>
        <p className="text-lg">{page.content}</p>
      </main>
      <footer className="mt-4">
        <div className="flex items-center justify-between mb-4">
          <Button onClick={prevPage} disabled={currentPage === 0} variant="secondary" className="w-24 disabled:opacity-50">Prev</Button>
          <div className="flex gap-2">
            {pages.map((_, i) => (
                <div key={i} className={`w-3 h-3 rounded-full ${i === currentPage ? 'bg-primary' : 'bg-white/50'}`}></div>
            ))}
          </div>
          <Button onClick={nextPage} disabled={currentPage === pages.length - 1} variant="secondary" className="w-24 disabled:opacity-50">Next</Button>
        </div>
        <Button onClick={() => onNavigate('home')}>Got it!</Button>
      </footer>
    </div>
  );
};

export default HowToPlayScreen;
