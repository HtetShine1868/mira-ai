// Short synthesized chimes for a finished scan. No audio files.
import { hasUnsafeProof } from '../components/mira/emotions.js';

let audioContext;

function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioContext) audioContext = new AudioCtx();
  return audioContext;
}

/** Call from the scan click so the browser allows the later chime. */
export function unlockMiraSounds() {
  const ctx = getAudioContext();
  if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
}

function blip(ctx, { frequency, start, duration, type = 'sine', volume = 0.07 }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const when = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, when);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(volume, when + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + duration + 0.02);
}

function playNotes(notes) {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().then(() => playNotes(notes)).catch(() => {});
    return;
  }
  notes.forEach((note) => blip(ctx, note));
}

/** Safe chime for a safe answer. Warning only when the answer includes proof. */
export function playScanAnswer(result) {
  const level = typeof result?.riskLevel === 'string' ? result.riskLevel.trim().toLowerCase() : '';
  const safe = result?.isSafe === true || level === 'safe';
  if (safe) {
    playNotes([
      { frequency: 523.25, start: 0, duration: 0.14, volume: 0.06 },
      { frequency: 659.25, start: 0.09, duration: 0.16, volume: 0.065 },
      { frequency: 783.99, start: 0.18, duration: 0.28, volume: 0.07 },
    ]);
    return;
  }
  if (!hasUnsafeProof(result)) return;
  const danger = level === 'high' || level === 'critical';
  playNotes(danger
    ? [
        { frequency: 466.16, start: 0, duration: 0.12, type: 'triangle', volume: 0.06 },
        { frequency: 392, start: 0.13, duration: 0.12, type: 'triangle', volume: 0.06 },
        { frequency: 311.13, start: 0.26, duration: 0.26, type: 'triangle', volume: 0.07 },
      ]
    : [
        { frequency: 523.25, start: 0, duration: 0.13, type: 'triangle', volume: 0.055 },
        { frequency: 392, start: 0.15, duration: 0.28, type: 'triangle', volume: 0.065 },
      ]);
}
