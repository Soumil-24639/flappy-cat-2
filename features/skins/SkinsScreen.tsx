
import React from 'react';
import type { Screen, CatSkin } from '../../types';
import { useGameData } from '../../context/GameDataContext';
import { SKINS } from '../../constants';
import CatSprite from '../../components/CatSprite';
import Button from '../../components/Button';

interface SkinsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const SkinsScreen: React.FC<SkinsScreenProps> = ({ onNavigate }) => {
  const { gameData, selectSkin } = useGameData();
  const { unlockedSkins, selectedSkin, totalScore } = gameData;

  return (
    <div className="w-full h-full flex flex-col p-6 bg-sky-day dark:bg-sky-night text-slate-700 dark:text-white">
      <header className="text-center mb-4">
        <h1 className="text-4xl font-extrabold">Choose Your Cat</h1>
        <p>Total Score: {totalScore}</p>
      </header>
      <main className="flex-grow overflow-y-auto space-y-4">
        {Object.entries(SKINS).map(([key, skinData]) => {
          const skinKey = key as CatSkin;
          const isUnlocked = unlockedSkins.includes(skinKey);
          const isSelected = selectedSkin === skinKey;
          const progress = isUnlocked ? 100 : Math.min(100, Math.floor((totalScore / skinData.unlockScore) * 100));

          return (
            <div
              key={skinKey}
              onClick={() => isUnlocked && selectSkin(skinKey)}
              className={`p-4 rounded-2xl border-4 flex items-center gap-4 transition-all duration-200 ${
                isSelected ? 'border-primary bg-primary/20' : 'border-transparent bg-white/30 dark:bg-slate-700/50'
              } ${isUnlocked ? 'cursor-pointer hover:bg-primary/10' : 'opacity-60'}`}
            >
              <div className="w-20 h-20 bg-white/50 dark:bg-slate-600 rounded-full flex items-center justify-center">
                  <CatSprite colors={skinData.colors} className="w-16 h-16" />
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold">{skinData.name}</h3>
                {!isUnlocked ? (
                  <>
                    <p className="text-sm">Unlock at {skinData.unlockScore} total score</p>
                    <div className="w-full bg-gray-300 dark:bg-gray-600 rounded-full h-2.5 mt-1">
                      <div className="bg-secondary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-green-600 dark:text-green-400">Unlocked!</p>
                )}
              </div>
              {!isUnlocked && <div className="text-4xl">🔒</div>}
            </div>
          );
        })}
      </main>
      <footer className="mt-4">
        <Button onClick={() => onNavigate('home')} variant="secondary">Back to Home</Button>
      </footer>
    </div>
  );
};

export default SkinsScreen;
