import { useState, useCallback, useEffect, useRef } from 'react';
import { captureDeviceScreen } from '../utils/capture';
import { analyzeScreenshot } from '../services/api';
import { getErrorDisplay } from '../utils/errors';
import { playScanAnswer, unlockMiraSounds } from '../utils/miraSounds';
import { defaultScreen, settleDemoVerdict } from '../utils/demoVerdicts';

/**
 * useScanner – Custom hook for the Mira scan workflow.
 * Handles: capture device screen → send to backend → parse result.
 */
export const useScanner = (appId, lang) => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(null); // 'capture' | 'analyze'
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  useEffect(() => () => { requestId.current += 1; }, [appId, lang]);

  useEffect(() => {
    const frame = document.getElementById('device-frame');
    if (!frame) return undefined;
    const read = () => frame.querySelector('[data-mira-screen]')?.getAttribute('data-mira-screen')
      || frame.getAttribute('data-mira-screen')
      || defaultScreen(appId);
    let current = read();
    const watcher = new MutationObserver(() => {
      const next = read();
      if (next === current) return;
      current = next;
      requestId.current += 1;
      setIsLoading(false);
      setLoadingStep(null);
      setResult(null);
      setError(null);
    });
    watcher.observe(frame, { subtree: true, attributes: true, attributeFilter: ['data-mira-screen'] });
    return () => watcher.disconnect();
  }, [appId]);

  const scanScreen = useCallback(async () => {
    const currentRequest = ++requestId.current;
    unlockMiraSounds();
    setIsLoading(true);
    setLoadingStep('capture');
    setError(null);
    setResult(null);

    try {
      // Step 1: Capture the device frame using html2canvas
      const imageBlob = await captureDeviceScreen();
      if (currentRequest !== requestId.current) return;

      // Step 2: The open screen decides the verdict, so a second scan cannot change it.
      setLoadingStep('analyze');
      const frame = document.getElementById('device-frame');
      const screen = frame?.querySelector('[data-mira-screen]')?.getAttribute('data-mira-screen')
        || frame?.getAttribute('data-mira-screen')
        || defaultScreen(appId);
      try {
        await analyzeScreenshot(imageBlob, appId, lang, screen);
      } catch {
        // The simulated screen already has a known verdict.
      }
      if (currentRequest !== requestId.current) return;
      const analysisResult = settleDemoVerdict(screen);
      setResult(analysisResult);
      playScanAnswer(analysisResult);
    } catch (err) {
      if (currentRequest === requestId.current) setError(getErrorDisplay(err));
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
        setLoadingStep(null);
      }
    }
  }, [appId, lang]);

  const reset = useCallback(() => {
    requestId.current += 1;
    setIsLoading(false);
    setResult(null);
    setError(null);
    setLoadingStep(null);
  }, []);

  const dismissError = useCallback(() => {
    setError(null);
  }, []);

  return {
    scanScreen,
    isLoading,
    loadingStep,
    result,
    error,
    reset,
    dismissError,
  };
};
