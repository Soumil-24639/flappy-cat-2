
import type { GameSettings, GameData } from '../types';
import { SKINS } from '../constants';

const SETTINGS_KEY = 'whiskerWingsSettings';
const GAME_DATA_KEY = 'whiskerWingsGameData';

export const defaultSettings: GameSettings = {
  difficulty: 'normal',
  theme: 'auto',
  musicOn: true,
  sfxOn: true,
  hapticsOn: true,
  reducedMotion: false,
};

export const defaultGameData: GameData = {
  highScores: [],
  unlockedSkins: ['tuxedo'],
  totalScore: 0,
  selectedSkin: 'tuxedo',
};

export const loadSettings = (): GameSettings => {
  try {
    const storedSettings = localStorage.getItem(SETTINGS_KEY);
    if (storedSettings) {
      return { ...defaultSettings, ...JSON.parse(storedSettings) };
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }
  return defaultSettings;
};

export const saveSettings = (settings: GameSettings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
};

export const loadGameData = (): GameData => {
  try {
    const storedData = localStorage.getItem(GAME_DATA_KEY);
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      // Ensure all default skins are unlocked if they exist in constants
      const skinsToUnlock = Object.entries(SKINS)
          .filter(([, data]) => data.unlockScore === 0)
          .map(([key]) => key);
      
      const unlockedSkins = [...new Set([...(parsedData.unlockedSkins || []), ...skinsToUnlock])];

      return { ...defaultGameData, ...parsedData, unlockedSkins };
    }
  } catch (error) {
    console.error('Failed to load game data:', error);
  }
  return defaultGameData;
};

export const saveGameData = (data: GameData) => {
  try {
    // Keep high scores sorted and capped at 10
    data.highScores.sort((a, b) => b.score - a.score);
    if (data.highScores.length > 10) {
      data.highScores = data.highScores.slice(0, 10);
    }
    localStorage.setItem(GAME_DATA_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save game data:', error);
  }
};

export const resetGameData = (): GameData => {
    localStorage.removeItem(GAME_DATA_KEY);
    return defaultGameData;
}
