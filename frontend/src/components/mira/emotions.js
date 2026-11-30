// Layer poses for Mira. Eye paths share one command structure so they can morph.

export const EMOTIONS = [
  'idle',
  'happy',
  'thinking',
  'scanning',
  'worried',
  'alert',
  'sleeping',
  'talking',
  'greeting',
];

const SLEEP_MS = 45000;

export { SLEEP_MS };

function pill(l, t, r, b) {
  const w = r - l;
  const h = b - t;
  const iy = Math.min(w / 2, h / 2);
  const mid = (t + b) / 2;
  const n = (v) => Math.round(v * 100) / 100;
  return [
    `M ${n(l)} ${n(t + iy)}`,
    `C ${n(l)} ${n(t)} ${n(r)} ${n(t)} ${n(r)} ${n(t + iy)}`,
    `C ${n(r)} ${n(mid)} ${n(r)} ${n(mid)} ${n(r)} ${n(b - iy)}`,
    `C ${n(r)} ${n(b)} ${n(l)} ${n(b)} ${n(l)} ${n(b - iy)}`,
    `C ${n(l)} ${n(mid)} ${n(l)} ${n(mid)} ${n(l)} ${n(t + iy)}`,
    'Z',
  ].join(' ');
}

function shiftX(d, dx) {
  return d.replace(/[MC][^MCZ]*/g, (segment) => {
    const cmd = segment[0];
    const nums = segment.slice(1).trim().split(/[\s,]+/).filter(Boolean).map(Number);
    const out = nums.map((value, index) => (index % 2 === 0 ? Math.round((value + dx) * 100) / 100 : value));
    return `${cmd} ${out.join(' ')}`;
  });
}

const EYE_LEFT = {
  open: pill(41, 52, 53, 92),
  happy: 'M 36 58 C 38 70 46 78 47 78 C 48 78 56 70 58 58 C 55 64 51 67 47 67 C 43 67 39 64 36 58 Z',
  think: pill(42, 46, 52, 74),
  sleep: pill(37, 68, 57, 76),
};

export function eyePaths(shape) {
  const left = EYE_LEFT[shape] || EYE_LEFT.open;
  return { left, right: shiftX(left, 30) };
}

export function eyePose(emotion) {
  switch (emotion) {
    case 'happy':
    case 'greeting':
      return { shape: 'happy', tilt: 0, y: 0, scaleX: 1, scaleY: 1 };
    case 'thinking':
      return { shape: 'think', tilt: 0, y: 0, scaleX: 1, scaleY: 1 };
    case 'scanning':
      return { shape: 'open', tilt: 0, y: 1, scaleX: 0.84, scaleY: 0.94 };
    case 'worried':
      return { shape: 'open', tilt: 12, y: 3, scaleX: 1, scaleY: 0.92 };
    case 'alert':
      return { shape: 'open', tilt: 18, y: 1, scaleX: 1, scaleY: 1.02 };
    case 'sleeping':
      return { shape: 'sleep', tilt: 0, y: 4, scaleX: 1, scaleY: 1 };
    default:
      return { shape: 'open', tilt: 0, y: 0, scaleX: 1, scaleY: 1 };
  }
}

// rotate is degrees around the shoulder. loop is seconds; 0 plays once or settles.
export function armPose(emotion) {
  switch (emotion) {
    case 'happy':
      return { left: -30, right: 30 };
    case 'greeting':
      return { left: [-12, -40, -18], right: [12, 40, 18], duration: 0.45 };
    case 'thinking':
      return { left: -36, right: 8 };
    case 'scanning':
      return { left: [-10, 8, -10], right: [10, -8, 10], duration: 1.5, repeat: true };
    case 'worried':
      return { left: 16, right: -16 };
    case 'alert':
      return { left: 12, right: -12 };
    case 'sleeping':
      return { left: 20, right: -20 };
    case 'talking':
      return { left: [-8, -20, -8], right: [8, 20, 8], duration: 1.15, repeat: true };
    default:
      return { left: [-7, 5, -7], right: [7, -5, 7], duration: 3.4, repeat: true };
  }
}

export function browPose(emotion) {
  switch (emotion) {
    case 'worried':
      return { opacity: 1, y: 0, left: -14, right: 14 };
    case 'alert':
      return { opacity: 1, y: -1, left: -22, right: 22 };
    case 'thinking':
      return { opacity: 0.9, y: -3, left: -10, right: 4 };
    default:
      return { opacity: 0, y: 0, left: 0, right: 0 };
  }
}

function filled(value) {
  return Array.isArray(value) ? value.some((item) => String(item || '').trim()) : false;
}

/** A warning needs evidence, not only a label. */
export function hasUnsafeProof(result) {
  if (!result || result.isSafe === true) return false;
  const level = typeof result.riskLevel === 'string' ? result.riskLevel.trim().toLowerCase() : '';
  if (!level || level === 'safe') return false;
  const attack = typeof result.attackType === 'string' ? result.attackType.trim().toLowerCase() : '';
  const namedThreat = attack && !['unknown', 'none', 'n/a', 'safe'].includes(attack);
  const explanation = typeof result.explanation === 'string' && result.explanation.trim();
  const severity = result.severityBreakdown;
  const severityHit = severity && typeof severity === 'object' && Object.values(severity).some((item) => {
    const label = String(item || '').trim().toLowerCase();
    return label && !['none', 'n/a', 'low'].includes(label);
  });
  return filled(result.indicators) || filled(result.affectedElements) || !!explanation || namedThreat || !!severityHit;
}

export function resolveMiraPresentation({
  isLoading,
  result,
  chatOpen,
  asleep,
  greeting,
  panelOpen = true,
}) {
  // Closing the panel puts Mira back in idle. The saved result stays for when it opens again.
  if (!panelOpen) {
    if (asleep) return { emotion: 'sleeping', badge: null };
    return { emotion: 'idle', badge: null };
  }
  // While a scan is running, Mira stays in safe mode. Warning waits for proof.
  if (isLoading) return { emotion: 'happy', badge: null };
  const level = result?.riskLevel?.trim().toLowerCase();
  if (level === 'safe' || result?.isSafe === true) return { emotion: 'happy', badge: null };
  if (hasUnsafeProof(result)) {
    if (level === 'critical' || level === 'high') return { emotion: 'alert', badge: 'alert' };
    return { emotion: 'worried', badge: 'worried' };
  }
  if (greeting) return { emotion: 'greeting', badge: null };
  if (asleep) return { emotion: 'sleeping', badge: null };
  if (chatOpen) return { emotion: 'talking', badge: null };
  // No scanned threat. Stay in safe mode, with no warning mark.
  return { emotion: 'happy', badge: null };
}

