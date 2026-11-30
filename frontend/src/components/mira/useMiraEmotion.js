import { useCallback, useEffect, useRef, useState } from 'react';
import { SLEEP_MS, resolveMiraPresentation } from './emotions';

/**
 * Maps scanner and chat state onto Mira's expression.
 * Security results outrank greeting, sleep, and talking.
 */
export function useMiraEmotion({ isLoading, loadingStep, result, error, chatOpen, panelOpen = true }) {
  const [asleep, setAsleep] = useState(false);
  const [greeting, setGreeting] = useState(false);

  const sleepTimer = useRef(null);
  const greetTimer = useRef(null);

  const poke = useCallback(() => {
    setAsleep(false);
    window.clearTimeout(sleepTimer.current);
    sleepTimer.current = window.setTimeout(() => setAsleep(true), SLEEP_MS);
  }, []);

  useEffect(() => {
    poke();
    window.addEventListener('pointerdown', poke);
    window.addEventListener('keydown', poke);
    return () => {
      window.clearTimeout(sleepTimer.current);
      window.removeEventListener('pointerdown', poke);
      window.removeEventListener('keydown', poke);
    };
  }, [poke]);

  useEffect(() => {
    poke();
  }, [isLoading, result, error, poke]);

  useEffect(() => () => window.clearTimeout(greetTimer.current), []);

  const greet = useCallback(() => {
    setGreeting(true);
    window.clearTimeout(greetTimer.current);
    greetTimer.current = window.setTimeout(() => setGreeting(false), 700);
    poke();
  }, [poke]);

  const presentation = resolveMiraPresentation({
    isLoading,
    loadingStep,
    result,
    error,
    chatOpen,
    asleep,
    greeting,
    panelOpen,
  });

  return { ...presentation, greet };
}

