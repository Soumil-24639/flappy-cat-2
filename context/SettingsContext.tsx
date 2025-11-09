
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { GameSettings } from '../types';
import { loadSettings, saveSettings as saveSettingsToStorage } from '../services/storage';

interface SettingsContextType {
  settings: GameSettings;
  saveSettings: (newSettings: Partial<GameSettings>) => void;
  isDarkMode: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<GameSettings>(loadSettings);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const applyTheme = () => {
        const root = window.document.documentElement;
        if (settings.theme === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setIsDarkMode(prefersDark);
            prefersDark ? root.classList.add('dark') : root.classList.remove('dark');
        } else if (settings.theme === 'night') {
            setIsDarkMode(true);
            root.classList.add('dark');
        } else {
            setIsDarkMode(false);
            root.classList.remove('dark');
        }
    }
    
    applyTheme();
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', applyTheme);
    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [settings.theme]);

  const saveSettings = (newSettings: Partial<GameSettings>) => {
    setSettings(prevSettings => {
      const updatedSettings = { ...prevSettings, ...newSettings };
      saveSettingsToStorage(updatedSettings);
      return updatedSettings;
    });
  };
  
  return (
    <SettingsContext.Provider value={{ settings, saveSettings, isDarkMode }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
