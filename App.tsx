
import React, { useState, useMemo } from 'react';
import HomeScreen from './features/home/HomeScreen';
import GameScreen from './features/game/GameScreen';
import SkinsScreen from './features/skins/SkinsScreen';
import HighScoresScreen from './features/scores/HighScoresScreen';
import SettingsScreen from './features/settings/SettingsScreen';
import HowToPlayScreen from './features/howto/HowToPlayScreen';
import CreditsScreen from './features/credits/CreditsScreen';
import { SettingsProvider } from './context/SettingsContext';
import { GameDataProvider } from './context/GameDataContext';
import type { Screen } from './types';


const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const ScreenComponent = useMemo(() => {
    switch (currentScreen) {
      case 'game':
        return <GameScreen onNavigate={navigateTo} />;
      case 'skins':
        return <SkinsScreen onNavigate={navigateTo} />;
      case 'high-scores':
        return <HighScoresScreen onNavigate={navigateTo} />;
      case 'settings':
        return <SettingsScreen onNavigate={navigateTo} />;
      case 'how-to-play':
        return <HowToPlayScreen onNavigate={navigateTo} />;
      case 'credits':
        return <CreditsScreen onNavigate={navigateTo} />;
      case 'home':
      default:
        return <HomeScreen onNavigate={navigateTo} />;
    }
  }, [currentScreen]);

  return (
    <SettingsProvider>
      <GameDataProvider>
        <div className="font-body w-screen h-screen overflow-hidden flex items-center justify-center transition-colors duration-500">
          <div className="w-full h-full sm:w-[420px] sm:h-[800px] sm:border-4 sm:border-gray-800 sm:rounded-3xl shadow-2xl relative bg-cover bg-center">
            {ScreenComponent}
          </div>
        </div>
      </GameDataProvider>
    </SettingsProvider>
  );
};

export default App;
