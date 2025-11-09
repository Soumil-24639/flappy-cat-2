
import { useMemo, useCallback } from 'react';

export const useSound = (soundB64: string, volume: number = 0.5) => {
  const audio = useMemo(() => {
    if (typeof window !== 'undefined') {
        return new Audio(soundB64);
    }
    return null;
  }, [soundB64]);

  const play = useCallback(() => {
    if (audio) {
      audio.volume = volume;
      audio.currentTime = 0;
      audio.play().catch(e => {
        if (e.name !== 'NotAllowedError') {
             console.error("Error playing sound:", e)
        }
      });
    }
  }, [audio, volume]);

  return play;
};
