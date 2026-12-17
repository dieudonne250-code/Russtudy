import { useCallback } from 'react';
import { useProgress } from '../context/ProgressContext.jsx';
import { playCorrectSound } from '../services/sound.js';

/** Returns feedback(correct): plays the "correct" chime when the answer is right and sound effects are on. */
export function useAnswerSound() {
  const { progress } = useProgress();
  const enabled = progress.settings.soundEffects;
  return useCallback((correct) => {
    if (correct && enabled) playCorrectSound();
  }, [enabled]);
}
