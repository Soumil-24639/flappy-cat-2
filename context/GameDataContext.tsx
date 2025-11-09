
import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { GameData, ScoreEntry, CatSkin } from '../types';
import { loadGameData, saveGameData as saveGameDataToStorage, resetGameData as resetGameDataInStorage } from '../services/storage';
import { SKINS } from '../constants';

interface GameDataContextType {
  gameData: GameData;
  addScore: (score: number) => void;
  unlockSkins: () => void;
  selectSkin: (skin: CatSkin) => void;
  resetGameData: () => void;
}

const GameDataContext = createContext<GameDataContextType | undefined>(undefined);

export const GameDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameData, setGameData] = useState<GameData>(loadGameData);

  const saveAndSetGameData = (newData: Partial<GameData>) => {
    setGameData(prevData => {
        const updatedData = { ...prevData, ...newData };
        saveGameDataToStorage(updatedData);
        return updatedData;
    });
  }

  const addScore = (score: number) => {
    if (score > 0) {
      setGameData(prevData => {
        const newTotalScore = prevData.totalScore + score;
        const newHighScores: ScoreEntry[] = [...prevData.highScores, { score, date: new Date().toISOString(), skin: prevData.selectedSkin }];
        newHighScores.sort((a, b) => b.score - a.score);

        const updatedData = {
          ...prevData,
          totalScore: newTotalScore,
          highScores: newHighScores.slice(0, 10),
        };
        saveGameDataToStorage(updatedData);
        return updatedData;
      });
    }
  };

  const unlockSkins = () => {
    setGameData(prevData => {
      const newUnlockedSkins = [...prevData.unlockedSkins];
      Object.entries(SKINS).forEach(([skin, data]) => {
        if (prevData.totalScore >= data.unlockScore && !newUnlockedSkins.includes(skin as CatSkin)) {
          newUnlockedSkins.push(skin as CatSkin);
        }
      });
      if (newUnlockedSkins.length > prevData.unlockedSkins.length) {
          const updatedData = {...prevData, unlockedSkins: newUnlockedSkins};
          saveGameDataToStorage(updatedData);
          return updatedData;
      }
      return prevData;
    });
  };
  
  const selectSkin = (skin: CatSkin) => {
      saveAndSetGameData({ selectedSkin: skin });
  }

  const resetGameData = () => {
    setGameData(resetGameDataInStorage());
  }

  return (
    <GameDataContext.Provider value={{ gameData, addScore, unlockSkins, selectSkin, resetGameData }}>
      {children}
    </GameDataContext.Provider>
  );
};

export const useGameData = (): GameDataContextType => {
  const context = useContext(GameDataContext);
  if (context === undefined) {
    throw new Error('useGameData must be used within a GameDataProvider');
  }
  return context;
};
