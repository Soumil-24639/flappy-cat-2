
import React, { useRef, useEffect, useState } from 'react';
import { useGameLoop } from './useGameLoop';
import type { Screen } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useGameData } from '../../context/GameDataContext';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import { MEDALS } from '../../constants';

interface GameScreenProps {
  onNavigate: (screen: Screen) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ onNavigate }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { settings, isDarkMode } = useSettings();
  const { gameData, addScore } = useGameData();
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle');

  const { gameState, flap, pause, resume, restart } = useGameLoop(
    canvasRef,
    settings,
    gameData.selectedSkin,
    isDarkMode
  );

  useEffect(() => {
    if (gameState.status === 'gameOver') {
      addScore(gameState.score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState.status]);

  const bestScore = gameData.highScores.length > 0 ? gameData.highScores[0].score : 0;
  const finalMedal = gameState.status === 'gameOver' ? MEDALS.slice().reverse().find(m => gameState.score >= m.threshold) : null;
  
  const handleShare = async () => {
    const shareData = {
        title: 'Whisker Wings High Score!',
        text: `I just scored ${gameState.score} in Whisker Wings! Can you beat it? 😺`,
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (error) {
            console.error('Error sharing:', error);
        }
    } else {
        // Fallback for browsers that don't support Web Share API
        try {
            await navigator.clipboard.writeText(shareData.url);
            setShareStatus('copied');
            setTimeout(() => setShareStatus('idle'), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
            alert('Failed to copy link.');
        }
    }
  };

  const handleInteraction = () => {
    if (gameState.status === 'playing') {
      flap();
    } else if (gameState.status !== 'gameOver') {
      resume(); // Start game on first tap
    }
  };

  return (
    <div
      className="w-full h-full cursor-pointer relative"
      onClick={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <canvas ref={canvasRef} className="w-full h-full" />
      
      {gameState.status === 'playing' && (
        <>
            <div className="absolute top-4 right-4 z-20">
                <button onClick={(e) => { e.stopPropagation(); pause(); }} className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-white text-2xl font-bold backdrop-blur-sm">
                    ||
                </button>
            </div>
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white text-6xl font-extrabold z-10" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.5)' }}>
                {gameState.score}
            </div>
        </>
      )}

      <Modal isOpen={gameState.status === 'paused'} title="Paused">
          <Button onClick={resume}>Resume</Button>
          <Button onClick={restart} variant="secondary">Restart</Button>
          <Button onClick={() => onNavigate('home')} variant="secondary">Home</Button>
      </Modal>

      <Modal isOpen={gameState.status === 'gameOver'} title="Game Over">
          <div className="text-slate-700 dark:text-white">
              <p className="text-xl">Score</p>
              <p className="text-5xl font-bold mb-2">{gameState.score}</p>
              <p className="text-xl">Best</p>
              <p className="text-3xl font-bold mb-4">{Math.max(bestScore, gameState.score)}</p>
              {finalMedal && (
                  <div className="mb-4">
                      <p className="text-2xl font-bold" style={{ color: finalMedal.color }}>{finalMedal.name} Medal!</p>
                  </div>
              )}
          </div>
          <Button onClick={restart}>Restart</Button>
          <Button onClick={handleShare} variant="secondary" disabled={shareStatus === 'copied'}>
            {shareStatus === 'copied' ? 'Link Copied!' : 'Share Score'}
          </Button>
          <Button onClick={() => onNavigate('home')} variant="secondary">Home</Button>
      </Modal>

    </div>
  );
};

export default GameScreen;