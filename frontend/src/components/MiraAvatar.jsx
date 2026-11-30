import MiraMascot from './mira/MiraMascot';

const LEGACY_STATE = {
  normal: 'idle',
  scanning: 'scanning',
  warning: 'worried',
  danger: 'alert',
};

export default function MiraAvatar({ state = 'normal', emotion, size = 80, badge, bounceSignal }) {
  const resolved = emotion || LEGACY_STATE[state] || 'idle';
  const resolvedBadge = badge ?? (resolved === 'alert' ? 'alert' : resolved === 'worried' ? 'worried' : null);
  return <MiraMascot emotion={resolved} badge={resolvedBadge} bounceSignal={bounceSignal} size={size} />;
}
