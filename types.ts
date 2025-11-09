
export type Screen = 'home' | 'game' | 'skins' | 'high-scores' | 'settings' | 'how-to-play' | 'credits';

export type Difficulty = 'easy' | 'normal' | 'hard';
export type Theme = 'day' | 'night' | 'auto';
export type CatSkin = 'tuxedo' | 'ginger' | 'calico' | 'siamese';

export interface GameSettings {
  difficulty: Difficulty;
  theme: Theme;
  musicOn: boolean;
  sfxOn: boolean;
  hapticsOn: boolean;
  reducedMotion: boolean;
}

export interface ScoreEntry {
  score: number;
  date: string;
  skin: CatSkin;
}

export interface GameData {
  highScores: ScoreEntry[];
  unlockedSkins: CatSkin[];
  totalScore: number;
  selectedSkin: CatSkin;
}

export interface GameState {
  catY: number;
  catVelocity: number;
  pipes: { x: number; gapY: number }[];
  score: number;
  status: 'playing' | 'paused' | 'gameOver';
  powerUp: PowerUp | null;
  gameTime: number;
  fishTreats: { x: number; y: number; collected: boolean }[];
}

export type PowerUpType = 'catnip-zoom' | 'nine-lives';
export interface PowerUp {
  type: PowerUpType;
  active: boolean;
  duration: number;
  spawnX: number;
  spawnY: number;
  collected: boolean;
}

export interface Medal {
    name: string;
    threshold: number;
    color: string;
}
