
import React from 'react';
import type { Screen } from '../../types';
import { useGameData } from '../../context/GameDataContext';
import Button from '../../components/Button';
import { SKINS } from '../../constants';
import CatSprite from '../../components/CatSprite';

interface HighScoresScreenProps {
  onNavigate: (screen: Screen) => void;
}

const HighScoresScreen: React.FC<HighScoresScreenProps> = ({ onNavigate }) => {
  const { gameData } = useGameData();
  const { highScores } = gameData;

  return (
    <div className="w-full h-full flex flex-col p-6 bg-sky-day dark:bg-sky-night text-slate-700 dark:text-white">
      <header className="text-center mb-4">
        <h1 className="text-4xl font-extrabold">High Scores</h1>
      </header>
      <main className="flex-grow overflow-y-auto space-y-2">
        {highScores.length > 0 ? (
          highScores.map((entry, index) => (
            <div
              key={index}
              className="p-3 rounded-lg bg-white/30 dark:bg-slate-700/50 flex items-center gap-4"
            >
              <span className="text-2xl font-bold w-8 text-center">{index + 1}</span>
              <CatSprite colors={SKINS[entry.skin].colors} className="w-10 h-10"/>
              <div className="flex-grow">
                <p className="font-bold text-xl">{entry.score} points</p>
                <p className="text-xs">{new Date(entry.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center mt-10">
            <p className="text-xl">No scores yet!</p>
            <p>Go play a round!</p>
          </div>
        )}
      </main>
      <footer className="mt-4">
        <Button onClick={() => onNavigate('home')} variant="secondary">Back to Home</Button>
      </footer>
    </div>
  );
};

export default HighScoresScreen;
