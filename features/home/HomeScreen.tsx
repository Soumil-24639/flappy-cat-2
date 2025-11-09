
import React, { useEffect, useState } from 'react';
import type { Screen } from '../../types';
import Button from '../../components/Button';
import CatSprite from '../../components/CatSprite';
import PawIcon from '../../components/PawIcon';
import { useGameData } from '../../context/GameDataContext';
import { SKINS, MEDALS } from '../../constants';
import { useSettings } from '../../context/SettingsContext';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { gameData, unlockSkins } = useGameData();
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle');
  const { isDarkMode } = useSettings();
  const { highScores, selectedSkin } = gameData;
  const bestScore = highScores.length > 0 ? highScores[0].score : 0;
  const currentSkin = SKINS[selectedSkin];

  useEffect(() => {
    unlockSkins();
  }, [gameData.totalScore, unlockSkins]);
  
  const lastBestMedal = MEDALS.slice().reverse().find(m => bestScore >= m.threshold);

  const handleShare = async () => {
    const shareData = {
        title: 'Whisker Wings',
        text: "Come play Whisker Wings with me! It's a super cute cat-themed game 😺",
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (error) {
            console.error('Error sharing:', error);
        }
    } else {
        try {
            await navigator.clipboard.writeText(shareData.url);
            setShareStatus('copied');
            setTimeout(() => setShareStatus('idle'), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    }
  };

  return (
    <div className={`w-full h-full flex flex-col justify-between p-6 bg-cover ${isDarkMode ? "bg-[url('https://picsum.photos/420/800?grayscale&blur=2')]" : "bg-[url('https://picsum.photos/420/800?blur=2')]"}`}>
      <header className="text-center text-white">
        <div className="flex items-center justify-center gap-2">
            <PawIcon className="w-10 h-10 text-primary -rotate-12"/>
            <h1 className="text-5xl font-extrabold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Whisker Wings</h1>
            <PawIcon className="w-10 h-10 text-primary rotate-12"/>
        </div>
        <div className="mt-4 p-2 bg-white/20 rounded-xl backdrop-blur-sm flex justify-around items-center">
            <div>
                <p className="font-bold">Best Score</p>
                <p className="text-2xl">{bestScore}</p>
            </div>
            {lastBestMedal && (
                <div>
                    <p className="font-bold">Top Medal</p>
                    <p className="text-2xl" style={{color: lastBestMedal.color}}>{lastBestMedal.name}</p>
                </div>
            )}
        </div>
      </header>

      <div className="flex justify-center items-center my-4">
        <div className="animate-hover">
            <CatSprite colors={currentSkin.colors} className="w-32 h-32" />
        </div>
      </div>

      <main className="space-y-3">
        <Button onClick={() => onNavigate('game')}>Play</Button>
        <div className="grid grid-cols-2 gap-3">
            <Button onClick={() => onNavigate('skins')} variant="secondary">Skins</Button>
            <Button onClick={() => onNavigate('high-scores')} variant="secondary">High Scores</Button>
            <Button onClick={() => onNavigate('settings')} variant="secondary">Settings</Button>
            <Button onClick={() => onNavigate('how-to-play')} variant="secondary">How to Play</Button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button onClick={() => onNavigate('credits')} variant="secondary" className="text-sm">Credits</Button>
           <Button onClick={handleShare} variant="secondary" className="text-sm" disabled={shareStatus === 'copied'}>
              {shareStatus === 'copied' ? 'Link Copied!' : 'Share Game'}
           </Button>
        </div>
      </main>
    </div>
  );
};

export default HomeScreen;