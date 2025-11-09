
import React, { useState } from 'react';
import type { Screen, Difficulty, Theme } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useGameData } from '../../context/GameDataContext';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

interface SettingsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onNavigate }) => {
  const { settings, saveSettings } = useSettings();
  const { resetGameData } = useGameData();
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const handleReset = () => {
    resetGameData();
    setIsResetConfirmOpen(false);
  }

  return (
    <div className="w-full h-full flex flex-col p-6 bg-sky-day dark:bg-sky-night text-slate-700 dark:text-white">
      <header className="text-center mb-4">
        <h1 className="text-4xl font-extrabold">Settings</h1>
      </header>
      <main className="flex-grow overflow-y-auto space-y-6">
        <SettingGroup title="Difficulty">
            <SegmentedControl<Difficulty>
                options={{ easy: 'Easy', normal: 'Normal', hard: 'Hard' }}
                value={settings.difficulty}
                onChange={(val) => saveSettings({ difficulty: val })}
            />
        </SettingGroup>
        <SettingGroup title="Theme">
            <SegmentedControl<Theme>
                options={{ day: 'Day', night: 'Night', auto: 'Auto' }}
                value={settings.theme}
                onChange={(val) => saveSettings({ theme: val })}
            />
        </SettingGroup>
         <SettingGroup title="Audio & Feel">
            <ToggleSwitch label="SFX" checked={settings.sfxOn} onChange={(val) => saveSettings({ sfxOn: val })} />
            <ToggleSwitch label="Haptics" checked={settings.hapticsOn} onChange={(val) => saveSettings({ hapticsOn: val })} />
        </SettingGroup>
        <SettingGroup title="Accessibility">
            <ToggleSwitch label="Reduced Motion" checked={settings.reducedMotion} onChange={(val) => saveSettings({ reducedMotion: val })} />
        </SettingGroup>
         <SettingGroup title="Data">
            <Button onClick={() => setIsResetConfirmOpen(true)} className="bg-red-500 hover:bg-red-600">Reset Progress</Button>
        </SettingGroup>
      </main>
      <footer className="mt-4">
        <Button onClick={() => onNavigate('home')} variant="secondary">Back to Home</Button>
      </footer>
      <Modal isOpen={isResetConfirmOpen} title="Are you sure?">
        <p className="text-slate-700 dark:text-white mb-4">This will erase your high scores and unlocked skins forever!</p>
        <Button onClick={handleReset} className="bg-red-500 hover:bg-red-600">Yes, Reset</Button>
        <Button onClick={() => setIsResetConfirmOpen(false)} variant="secondary">Cancel</Button>
      </Modal>
    </div>
  );
};

const SettingGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <div className="space-y-2 bg-white/20 dark:bg-slate-700/40 p-4 rounded-lg">
            {children}
        </div>
    </div>
);

interface ToggleSwitchProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}
const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ label, checked, onChange }) => (
    <div className="flex items-center justify-between">
        <span className="font-semibold">{label}</span>
        <button onClick={() => onChange(!checked)} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${checked ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`}/>
        </button>
    </div>
);

interface SegmentedControlProps<T extends string> {
    options: Record<T, string>;
    value: T;
    onChange: (value: T) => void;
}
const SegmentedControl = <T extends string,>({ options, value, onChange }: SegmentedControlProps<T>) => (
    <div className="flex w-full bg-gray-200 dark:bg-gray-800 rounded-lg p-1">
        {(Object.keys(options) as T[]).map((key) => (
            <button key={key} onClick={() => onChange(key)} className={`flex-1 p-1 rounded-md text-center font-semibold transition-colors ${value === key ? 'bg-secondary text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                {options[key]}
            </button>
        ))}
    </div>
);


export default SettingsScreen;
