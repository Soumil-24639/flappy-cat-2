// FIX: Import React to resolve 'Cannot find namespace React' error when using React.RefObject type.
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { GameSettings, CatSkin, GameState, PowerUp } from '../../types';
// FIX: Import `PIPE_WIDTH` to resolve 'Cannot find name' errors on lines 119 and 120.
import {
  GAME_WIDTH, GAME_HEIGHT, BIRD_START_Y, BIRD_START_X, PIPE_SPACING, GROUND_HEIGHT, DIFFICULTIES, FISH_TREAT_SCORE,
  POWERUP_SPAWN_CHANCE, CATNIP_ZOOM_DURATION, NINE_LIVES_SHIELD_DURATION, BIRD_WIDTH, BIRD_HEIGHT, PIPE_WIDTH
} from '../../constants';
import * as Painters from './painters';
import { useSound } from '../../hooks/useSound';
import { SOUNDS } from '../../constants';

export const useGameLoop = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  settings: GameSettings,
  skin: CatSkin,
  isDarkMode: boolean
) => {
  const { difficulty, sfxOn, hapticsOn, reducedMotion } = settings;
  const gameLoopId = useRef<number>();
  const lastTime = useRef<number>(0);
  const difficultySettings = DIFFICULTIES[difficulty];

  const getInitialState = (): GameState => ({
    catY: BIRD_START_Y,
    catVelocity: 0,
    pipes: [{ x: GAME_WIDTH, gapY: GAME_HEIGHT / 2 }],
    score: 0,
    status: 'paused',
    powerUp: null,
    gameTime: 0,
    fishTreats: [],
  });

  const [gameState, setGameState] = useState<GameState>(getInitialState);
  
  const playFlapSound = useSound(SOUNDS.FLAP, 0.5);
  const playScoreSound = useSound(SOUNDS.SCORE, 0.5);
  const playHitSound = useSound(SOUNDS.HIT, 0.5);

  const gameOver = useCallback(() => {
    if (gameState.status === 'gameOver') return;
    if (sfxOn) playHitSound();
    if (hapticsOn && 'vibrate' in navigator) navigator.vibrate(200);
    setGameState(prev => ({ ...prev, status: 'gameOver' }));
  }, [gameState.status, sfxOn, hapticsOn, playHitSound]);

  const gameLoop = useCallback((timestamp: number) => {
    if (!lastTime.current) {
      lastTime.current = timestamp;
      gameLoopId.current = requestAnimationFrame(gameLoop);
      return;
    }

    const deltaTime = timestamp - lastTime.current;
    lastTime.current = timestamp;

    setGameState(prev => {
      if (prev.status !== 'playing') return prev;

      let newState = { ...prev };
      const gameSpeed = difficultySettings.speed * (newState.powerUp?.type === 'catnip-zoom' && newState.powerUp.active ? 0.5 : 1);

      // Update cat position
      newState.catVelocity += difficultySettings.gravity;
      newState.catY += newState.catVelocity;
      newState.gameTime += deltaTime;

      // Ground collision
      if (newState.catY > GAME_HEIGHT - GROUND_HEIGHT - BIRD_HEIGHT) {
        gameOver();
        return { ...newState, catY: GAME_HEIGHT - GROUND_HEIGHT - BIRD_HEIGHT };
      }
      
      // Top collision
      if (newState.catY < 0) {
          newState.catY = 0;
          newState.catVelocity = 0;
      }

      // Update pipes
      let scored = false;
      newState.pipes = newState.pipes.map(pipe => {
        const newX = pipe.x - gameSpeed;
        if (pipe.x > BIRD_START_X && newX <= BIRD_START_X) {
          newState.score += 1;
          scored = true;
        }
        return { ...pipe, x: newX };
      }).filter(pipe => pipe.x > -PIPE_SPACING);

      if (scored && sfxOn) playScoreSound();

      // Add new pipes
      const lastPipe = newState.pipes[newState.pipes.length - 1];
      if (lastPipe.x < GAME_WIDTH - PIPE_SPACING) {
        const newGapY = Math.random() * (GAME_HEIGHT - GROUND_HEIGHT - difficultySettings.pipeGap - 100) + 50 + difficultySettings.pipeGap / 2;
        newState.pipes.push({ x: lastPipe.x + PIPE_SPACING, gapY: newGapY });
        
        // Spawn power-up?
        if (!newState.powerUp && Math.random() < POWERUP_SPAWN_CHANCE) {
            const type = Math.random() > 0.5 ? 'catnip-zoom' : 'nine-lives';
            newState.powerUp = { type, active: false, spawnX: lastPipe.x + PIPE_SPACING / 2, spawnY: newGapY, duration: 0, collected: false };
        }
        
        // Spawn fish treats
        if (Math.random() < 0.3) { // 30% chance to spawn a treat
            newState.fishTreats.push({ x: lastPipe.x + PIPE_SPACING / 2, y: newGapY + (Math.random() - 0.5) * (difficultySettings.pipeGap - 50), collected: false });
        }
      }

      // Update fish treats
      newState.fishTreats = newState.fishTreats.map(treat => ({...treat, x: treat.x - gameSpeed})).filter(treat => treat.x > -20);
      
      // Update power-up position
      if (newState.powerUp && !newState.powerUp.collected) {
        newState.powerUp.spawnX -= gameSpeed;
        // Despawn if it moves off-screen
        if (newState.powerUp.spawnX < -30) {
          newState.powerUp = null;
        }
      }

      // Collision detection
      const catRect = { x: BIRD_START_X, y: newState.catY, width: BIRD_WIDTH, height: BIRD_HEIGHT };
      
      // Pipe collision
      for (const pipe of newState.pipes) {
          const pipeTopRect = { x: pipe.x, y: 0, width: PIPE_WIDTH, height: pipe.gapY - difficultySettings.pipeGap / 2 };
          const pipeBottomRect = { x: pipe.x, y: pipe.gapY + difficultySettings.pipeGap / 2, width: PIPE_WIDTH, height: GAME_HEIGHT };
          
          if ((catRect.x < pipeTopRect.x + pipeTopRect.width && catRect.x + catRect.width > pipeTopRect.x && catRect.y < pipeTopRect.y + pipeTopRect.height && catRect.y + catRect.height > pipeTopRect.y) ||
              (catRect.x < pipeBottomRect.x + pipeBottomRect.width && catRect.x + catRect.width > pipeBottomRect.x && catRect.y < pipeBottomRect.y + pipeBottomRect.height && catRect.y + catRect.height > pipeBottomRect.y)) {
                if (newState.powerUp?.type === 'nine-lives' && newState.powerUp.active) {
                    newState.powerUp = null; // Use shield and remove it
                } else {
                    gameOver();
                }
                break;
          }
      }
      
      // Fish treat collection
      newState.fishTreats.forEach((treat, index) => {
        if (!treat.collected) {
            const treatRect = { x: treat.x, y: treat.y, width: 20, height: 20 };
            if (catRect.x < treatRect.x + treatRect.width && catRect.x + catRect.width > treatRect.x && catRect.y < treatRect.y + treatRect.height && catRect.y + catRect.height > treatRect.y) {
                newState.fishTreats[index].collected = true;
                newState.score += FISH_TREAT_SCORE;
                if (sfxOn) playScoreSound();
            }
        }
      });
      newState.fishTreats = newState.fishTreats.filter(t => !t.collected);

      // Power-up logic
      if (newState.powerUp && !newState.powerUp.collected) {
          const powerUpRect = { x: newState.powerUp.spawnX, y: newState.powerUp.spawnY, width: 30, height: 30 };
          if(catRect.x < powerUpRect.x + powerUpRect.width && catRect.x + catRect.width > powerUpRect.x && catRect.y < powerUpRect.y + powerUpRect.height && catRect.y + catRect.height > powerUpRect.y) {
              newState.powerUp.collected = true;
              newState.powerUp.active = true;
              newState.powerUp.duration = newState.powerUp.type === 'catnip-zoom' ? CATNIP_ZOOM_DURATION : NINE_LIVES_SHIELD_DURATION;
          }
      }
      if (newState.powerUp?.active) {
          newState.powerUp.duration -= deltaTime;
          if (newState.powerUp.duration <= 0) {
              newState.powerUp = null;
          }
      }

      return newState;
    });

    gameLoopId.current = requestAnimationFrame(gameLoop);
  }, [difficultySettings, gameOver, sfxOn, playScoreSound]);
  
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = GAME_WIDTH;
    canvas.height = GAME_HEIGHT;

    Painters.drawBackground(ctx, isDarkMode, reducedMotion, gameState.gameTime);
    Painters.drawPipes(ctx, gameState.pipes, isDarkMode);
    Painters.drawFishTreats(ctx, gameState.fishTreats);
    if(gameState.powerUp && !gameState.powerUp.collected) Painters.drawPowerUp(ctx, gameState.powerUp);
    Painters.drawGround(ctx, isDarkMode, reducedMotion, gameState.gameTime);
    Painters.drawCat(ctx, gameState.catY, skin, gameState.catVelocity, gameState.powerUp);
    
    if (gameState.status === 'paused') {
        Painters.drawPausedText(ctx);
    }

  }, [canvasRef, gameState, isDarkMode, reducedMotion, skin]);

  useEffect(() => {
    draw();
  }, [draw, gameState]);

  const flap = () => {
    if (gameState.status === 'playing') {
      setGameState(prev => ({ ...prev, catVelocity: difficultySettings.flapStrength }));
      if (sfxOn) playFlapSound();
    }
  };

  const pause = () => {
    if (gameState.status === 'playing') {
      setGameState(prev => ({ ...prev, status: 'paused' }));
    }
  };

  const resume = () => {
    lastTime.current = performance.now(); // Reset lastTime to avoid a large jump
    setGameState(prev => ({ ...prev, status: 'playing' }));
  };

  const restart = () => {
    setGameState(getInitialState());
    resume();
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (gameState.status === 'playing') {
            flap();
        } else if(gameState.status === 'paused') {
            resume();
        } else if (gameState.status === 'gameOver') {
            restart();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.status]);

  useEffect(() => {
    if (gameState.status === 'playing') {
      gameLoopId.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopId.current) {
        cancelAnimationFrame(gameLoopId.current);
      }
    }
    return () => {
      if (gameLoopId.current) {
        cancelAnimationFrame(gameLoopId.current);
      }
    };
  }, [gameState.status, gameLoop]);
  
  return { gameState, flap, pause, resume, restart };
};