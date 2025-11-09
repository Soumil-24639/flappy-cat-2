
import React from 'react';
import type { Screen } from '../../types';
import Button from '../../components/Button';
import PawIcon from '../../components/PawIcon';

interface CreditsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const CreditsScreen: React.FC<CreditsScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-sky-day dark:bg-sky-night text-slate-700 dark:text-white">
      <header className="text-center">
        <h1 className="text-4xl font-extrabold">Credits</h1>
      </header>
      
      <main className="text-center space-y-6">
        <div className="flex flex-col items-center">
            <PawIcon className="w-16 h-16 text-primary mb-2"/>
            <p className="text-xl font-semibold">"Whisker Wings"</p>
            <p>Made with love for my sister who loves cats.</p>
        </div>
        
        <div>
            <h2 className="text-2xl font-bold">Producer</h2>
            <p>You!</p>
        </div>

        <div>
            <h2 className="text-2xl font-bold">Development</h2>
            <p>Soumil</p>
        </div>

        <div>
            <h2 className="text-2xl font-bold">Powered By</h2>
            <p>React, TypeScript, and Tailwind CSS</p>
        </div>
      </main>

      <footer className="mt-4">
        <Button onClick={() => onNavigate('home')} variant="secondary">Back to Home</Button>
      </footer>
    </div>
  );
};

export default CreditsScreen;
