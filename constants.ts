import type { Difficulty, CatSkin, Medal } from './types';

// Game physics and mechanics
export const GAME_WIDTH = 420;
export const GAME_HEIGHT = 800;

export const BIRD_WIDTH = 56;
export const BIRD_HEIGHT = 44;
export const BIRD_START_X = 75;
export const BIRD_START_Y = GAME_HEIGHT / 2;

export const PIPE_WIDTH = 60;
export const PIPE_SPACING = 300;
export const GROUND_HEIGHT = 100;
export const FISH_TREAT_SCORE = 3;

// Difficulty settings - Made easier for smoother gameplay
export const DIFFICULTIES: Record<Difficulty, { gravity: number; flapStrength: number; pipeGap: number; speed: number; }> = {
  easy:   { gravity: 0.12, flapStrength: -4.0, pipeGap: 280, speed: 1.2 },
  normal: { gravity: 0.15, flapStrength: -4.5, pipeGap: 240, speed: 1.8 },
  hard:   { gravity: 0.20, flapStrength: -5.0, pipeGap: 200, speed: 2.5 },
};

// Skin definitions
export const SKINS: Record<CatSkin, { name: string; unlockScore: number; colors: { body: string; detail1: string; detail2: string; } }> = {
  tuxedo: { name: 'Tuxedo', unlockScore: 0, colors: { body: '#2d3748', detail1: '#ffffff', detail2: '#f9a8d4' } },
  ginger: { name: 'Ginger', unlockScore: 25, colors: { body: '#f59e0b', detail1: '#fed7aa', detail2: '#f9a8d4' } },
  calico: { name: 'Calico', unlockScore: 100, colors: { body: '#fdfbf6', detail1: '#f59e0b', detail2: '#2d3748' } },
  siamese: { name: 'Siamese', unlockScore: 250, colors: { body: '#f5e6d3', detail1: '#6b4f4f', detail2: '#60a5fa' } },
};

// Medals
export const MEDALS: Medal[] = [
    { name: 'Bronze', threshold: 10, color: '#cd7f32' },
    { name: 'Silver', threshold: 25, color: '#c0c0c0' },
    { name: 'Gold', threshold: 50, color: '#ffd700' },
    { name: 'Purrfect', threshold: 100, color: '#a78bfa' }
];

// Power-ups
export const POWERUP_SPAWN_CHANCE = 0.1; // 10% chance per pipe
export const CATNIP_ZOOM_DURATION = 5000; // 5 seconds
export const NINE_LIVES_SHIELD_DURATION = 10000; // 10 seconds

// Base64 encoded sound effects
// Using new valid, royalty-free WAVs to fix "no supported sources" errors.
export const SOUNDS = {
  FLAP: 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQwAAAC/gP/A/4D/gP+A/4D/gP8=',
  SCORE: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQwAAACAgIA/Pz8/Pz8/Pz8/=',
  HIT: 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQoAAACG/5z/l/+T/4//hv+A/w==',
};