import React from 'react';

/**
 * Mira Ghost Mascot SVG Icons — Pixel-matched to user provided assets:
 * 1. Normal: Ghost mascot with neutral oval eyes (Image 4)
 * 2. Searching: Ghost mascot holding purple magnifying glass (Image 3)
 * 3. Safe: Ghost mascot with happy curved eyes ^ ^ (Image 1)
 * 4. Danger: Ghost mascot with sad eyes and orange ! badge (Image 2)
 */

export const GhostMascotNormal = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Body */}
    <path d="M50 10C30 10 15 26 15 48C15 62 10 74 5 80C15 84 30 85 50 85C70 85 85 84 95 80C90 74 85 62 85 48C85 26 70 10 50 10Z" fill="white" stroke="#1e1e2d" strokeWidth="3" strokeLinejoin="round" />
    {/* Tail Point */}
    <path d="M85 20C88 14 93 11 95 10C92 18 90 24 85 28Z" fill="white" stroke="#1e1e2d" strokeWidth="2" />
    {/* Side Arms */}
    <path d="M16 60C10 65 5 72 8 76C12 78 20 72 22 66Z" fill="white" stroke="#1e1e2d" strokeWidth="2.5" />
    <path d="M84 60C90 65 95 72 92 76C88 78 80 72 78 66Z" fill="white" stroke="#1e1e2d" strokeWidth="2.5" />
    {/* Black Visor Screen */}
    <rect x="25" y="32" width="50" height="38" rx="14" fill="#0d0e15" stroke="#1e1e2d" strokeWidth="2.5" />
    {/* Neutral Oval Eyes (Normal state - Image 4) */}
    <ellipse cx="40" cy="51" rx="4" ry="7" fill="white" />
    <ellipse cx="60" cy="51" rx="4" ry="7" fill="white" />
  </svg>
);

export const GhostMascotSearching = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Body */}
    <path d="M54 10C34 10 19 26 19 48C19 62 14 74 9 80C19 84 34 85 54 85C74 85 89 84 99 80C94 74 89 62 89 48C89 26 74 10 54 10Z" fill="white" stroke="#1e1e2d" strokeWidth="3" strokeLinejoin="round" />
    {/* Visor */}
    <rect x="29" y="32" width="50" height="38" rx="14" fill="#0d0e15" stroke="#1e1e2d" strokeWidth="2.5" />
    {/* Happy eyes ^ ^ */}
    <path d="M37 53 C37 47, 45 47, 45 53" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M63 53 C63 47, 71 47, 71 53" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
    {/* Magnifying Glass (Searching state - Image 3) */}
    <g transform="translate(-2, 10)">
      <circle cx="20" cy="52" r="13" fill="none" stroke="#7c3aed" strokeWidth="4.5" />
      <path d="M12 60 L3 76" stroke="#5b21b6" strokeWidth="5" strokeLinecap="round" />
      <circle cx="16" cy="48" r="3" fill="white" opacity="0.6" />
    </g>
  </svg>
);

export const GhostMascotSafe = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Body */}
    <path d="M50 10C30 10 15 26 15 48C15 62 10 74 5 80C15 84 30 85 50 85C70 85 85 84 95 80C90 74 85 62 85 48C85 26 70 10 50 10Z" fill="white" stroke="#1e1e2d" strokeWidth="3" strokeLinejoin="round" />
    {/* Tail Point */}
    <path d="M85 20C88 14 93 11 95 10C92 18 90 24 85 28Z" fill="white" stroke="#1e1e2d" strokeWidth="2" />
    {/* Side Arms */}
    <path d="M16 60C10 65 5 72 8 76C12 78 20 72 22 66Z" fill="white" stroke="#1e1e2d" strokeWidth="2.5" />
    <path d="M84 60C90 65 95 72 92 76C88 78 80 72 78 66Z" fill="white" stroke="#1e1e2d" strokeWidth="2.5" />
    {/* Black Visor Screen */}
    <rect x="25" y="32" width="50" height="38" rx="14" fill="#0d0e15" stroke="#1e1e2d" strokeWidth="2.5" />
    {/* Happy Eyes ^ ^ (Safe state - Image 1) */}
    <path d="M33 53 C33 46, 43 46, 43 53" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
    <path d="M57 53 C57 46, 67 46, 67 53" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const GhostMascotDanger = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Body */}
    <path d="M50 10C30 10 15 26 15 48C15 62 10 74 5 80C15 84 30 85 50 85C70 85 85 84 95 80C90 74 85 62 85 48C85 26 70 10 50 10Z" fill="white" stroke="#1e1e2d" strokeWidth="3" strokeLinejoin="round" />
    {/* Black Visor Screen */}
    <rect x="25" y="32" width="50" height="38" rx="14" fill="#0d0e15" stroke="#1e1e2d" strokeWidth="2.5" />
    {/* Sad Droopy Eyes (Danger state - Image 2) */}
    <path d="M34 50 C38 56, 44 56, 44 49" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M56 49 C56 56, 62 56, 66 50" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
    {/* Orange Exclamation Badge ! */}
    <circle cx="68" cy="38" r="11" fill="#f97316" stroke="white" strokeWidth="2" />
    <text x="68" y="43" fill="white" fontSize="14" fontWeight="900" textAnchor="middle">!</text>
  </svg>
);

export function RenderMiraLogo({ state, className = "w-9 h-9", customImg = null }) {
  if (customImg) {
    return <img src={customImg} alt={state} className={`${className} object-contain`} />;
  }

  switch (state) {
    case 'searching':
      return <GhostMascotSearching className={className} />;
    case 'safe':
      return <GhostMascotSafe className={className} />;
    case 'danger':
      return <GhostMascotDanger className={className} />;
    case 'normal':
    default:
      return <GhostMascotNormal className={className} />;
  }
}
