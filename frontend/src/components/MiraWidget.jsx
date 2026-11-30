import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { useScanner } from '../hooks/useScanner';
import LoadingAnimation from './LoadingAnimation';
import MiraChatPanel from './MiraChatPanel';

import MiraMascot from './mira/MiraMascot';

import { useMiraEmotion } from './mira/useMiraEmotion';
import { QUICK_QUESTIONS } from '../services/mockAI';
import { RISK_COLORS } from '../types/analysis';
import { getTranslation } from '../utils/translations';
import { RenderMiraLogo } from './MiraLogos';

const POSITION_KEY = 'mira-widget-offset';

/**
 * State-aware Mira Widget Floating Logos Configuration.
 */
export const DEFAULT_MIRA_LOGOS = {
  normal: {
    label: 'Mira AI',
    bg: 'bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500',
    ring: 'ring-white/30',
    glow: 'shadow-indigo-500/50',
    img: null,
  },
  searching: {
    label: 'Scanning...',
    bg: 'bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500',
    ring: 'ring-purple-400/60 animate-pulse',
    glow: 'shadow-purple-500/60',
    img: null,
  },
  safe: {
    label: 'Safe Screen',
    bg: 'bg-gradient-to-tr from-emerald-500 via-teal-600 to-green-600',
    ring: 'ring-emerald-300/60',
    glow: 'shadow-emerald-500/50',
    img: null,
  },
  danger: {
    label: 'Threat Detected',
    bg: 'bg-gradient-to-tr from-red-600 via-rose-600 to-amber-600',
    ring: 'ring-red-400/80 animate-bounce',
    glow: 'shadow-red-500/70',
    img: null,
  },
};

/**
 * MiraWidget — Resizable floating cybersecurity assistant widget.
 */
export default function MiraWidget({ activeApp, lang, customLogos = {} }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCompact, setIsCompact] = useState(false); // Resizability compact mode toggle
  const [phase, setPhase] = useState('idle'); // 'idle' | 'summary' | 'chat'
  const [chatInitialQuestion, setChatInitialQuestion] = useState('');
  const [chatInputValue, setChatInputValue] = useState('');

  const { scanScreen, isLoading, loadingStep, result, error, dismissError } =
    useScanner(activeApp, lang);

  const { emotion, badge, greet } = useMiraEmotion({
    isLoading,
    loadingStep,
    result,
    error,
    chatOpen: isExpanded && phase === 'chat' && !isLoading && !error && !!result,
    panelOpen: isExpanded,
  });
  const [bounceSignal, setBounceSignal] = useState(0);
  const dragRef = useRef(null);
  const restored = useRef(false);
  const pressOrigin = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [constraints, setConstraints] = useState({ left: 0, right: 0, top: 0, bottom: 0 });

  const measure = useCallback(() => {
    const node = dragRef.current;
    const parent = node?.offsetParent;
    if (!node || !parent || node.offsetWidth === 0 || node.offsetHeight === 0) return;
    const margin = 8;
    const next = {
      left: -(node.offsetLeft - margin),
      top: -(node.offsetTop - margin),
      right: Math.max(margin, parent.clientWidth - node.offsetLeft - node.offsetWidth - margin),
      bottom: Math.max(margin, parent.clientHeight - node.offsetTop - node.offsetHeight - margin),
    };
    setConstraints(next);
    x.set(Math.min(Math.max(x.get(), next.left), next.right));
    y.set(Math.min(Math.max(y.get(), next.top), next.bottom));
  }, [x, y]);

  const savePosition = () => {
    const nextX = Math.min(Math.max(x.get(), constraints.left), constraints.right);
    const nextY = Math.min(Math.max(y.get(), constraints.top), constraints.bottom);
    x.set(nextX);
    y.set(nextY);
    try {
      localStorage.setItem(POSITION_KEY, JSON.stringify({ x: nextX, y: nextY }));
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
  };

  // Derived: only go to summary/chat once we actually have a result
  const effectivePhase =
    result && !isLoading && !error
      ? phase === 'chat' ? 'chat' : 'summary'
      : 'idle';

  /* ── State-Aware Logo Calculation ──────────────────────────────── */
  const logoState = isLoading
    ? 'searching'
    : result && !error
      ? result.isSafe ? 'safe' : 'danger'
      : 'normal';

  const logos = { ...DEFAULT_MIRA_LOGOS, ...customLogos };
  const currentLogo = logos[logoState] || logos.normal;

  /* ── handlers ─────────────────────────────────────────────────── */
  const handleScan = () => { setPhase('idle'); setChatInitialQuestion(''); scanScreen(); };

  const toggleWidget = () => {
    setIsExpanded(v => !v);
    if (isExpanded) {
      setPhase(result ? 'summary' : 'idle');
      setChatInitialQuestion('');
      setChatInputValue('');
    }
  };

  useLayoutEffect(() => {
    if (!restored.current) {
      restored.current = true;
      try {
        const saved = JSON.parse(localStorage.getItem(POSITION_KEY) || 'null');
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
          x.set(saved.x);
          y.set(saved.y);
        }
      } catch {
        localStorage.removeItem(POSITION_KEY);
      }
    }
    measure();
  }, [measure, isExpanded, effectivePhase, x, y]);

  const activateMira = (event) => {
    const origin = pressOrigin.current;
    pressOrigin.current = null;
    const dragged = origin
      && event?.detail !== 0
      && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 6;
    if (dragged) return;
    setBounceSignal((value) => value + 1);
    if (!isExpanded) greet();
    toggleWidget();
  };

  const toggleCompactMode = (e) => {
    e.stopPropagation();
    setIsCompact(v => !v);
  };

  const openChat = (question) => { setChatInitialQuestion(question); setPhase('chat'); };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (chatInputValue.trim()) { openChat(chatInputValue.trim()); setChatInputValue(''); }
  };

  const handleBackToSummary = () => { setPhase('summary'); setChatInitialQuestion(''); };

  /* ── quick-question bubbles ───────────────────────────────────── */
  const bubbles = [
    { label: '❓ Why?',         full: QUICK_QUESTIONS[0] },
    { label: '🔧 What to do?',  full: QUICK_QUESTIONS[1] },
    { label: '🤔 Is it fake?',  full: QUICK_QUESTIONS[2] },
    { label: '👀 How to spot?', full: QUICK_QUESTIONS[3] },
    { label: '📚 Teach me',     full: QUICK_QUESTIONS[4] },
  ];

  /* ── risk colour tokens ───────────────────────────────────────── */
  const rc      = result ? (RISK_COLORS[result.riskLevel] || RISK_COLORS.Safe) : RISK_COLORS.Safe;
  const isSafe  = result?.isSafe;
  const icon    = isSafe ? '✅' : result?.riskLevel === 'Critical' ? '🚨' : '⚠️';

  const sevColor = (v) =>
    v === 'High' || v === 'Immediate' ? '#ef4444'
    : v === 'Medium' || v === 'Moderate' ? '#f59e0b'
    : '#6b7280';

  const statusKey = {
    idle: 'miraIdle',
    happy: 'miraHappy',
    thinking: 'miraThinking',
    scanning: 'miraScanning',
    worried: 'miraWorried',
    alert: 'miraAlert',
    sleeping: 'miraSleeping',
    talking: 'miraTalking',
    greeting: 'miraGreeting',
  }[emotion];

  /* ─────────────────────────────────────────────────────────────── */
  return (
    <>
      <motion.div
        ref={dragRef}
        drag
        dragMomentum={false}
        dragElastic={0.06}
        dragConstraints={constraints}
        onDragEnd={savePosition}
        data-mira-widget
        className="absolute bottom-4 right-4 z-[99] cursor-grab active:cursor-grabbing max-w-[calc(100vw-24px)]"
        style={{ userSelect: 'none' }}
      >
        {/* ── Collapsed State-Aware FAB ─────────────────────────── */}
        {!isExpanded ? (
          <button
            onClick={toggleWidget}
            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center
              ${currentLogo.bg} text-white shadow-2xl ${currentLogo.glow}
              hover:scale-110 active:scale-90 transition-all duration-200 ring-4 ${currentLogo.ring} relative
              ${logoState === 'searching' ? 'animate-pulse' : 'animate-[miraFloat_3s_ease-in-out_infinite]'}`}
            title={`${getTranslation(lang, 'miraSecurity')} (${currentLogo.label})`}
          >
            {/* Render 4-State Mascot Logo */}
            <RenderMiraLogo state={logoState} className="w-10 h-10 drop-shadow-md" customImg={currentLogo.img} />
          </button>

        ) : (
          /* ── Resizable Expanded Panel ────────────────────────── */
          <div
            className="bg-white rounded-2xl shadow-2xl shadow-black/20 border border-gray-200
              animate-[slideUp_0.25s_ease-out] flex flex-col overflow-hidden transition-all duration-200"
            style={{
              width: isCompact ? 245 : 275,
              height: effectivePhase === 'chat'
                ? (isCompact ? 340 : 410)
                : 'auto',
              maxHeight: isCompact ? '55vh' : '72vh',
            }}
          >
            {/* ── Header with Resize Toggle & Close Button ──────── */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex-shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <RenderMiraLogo state={logoState} className="w-5 h-5" customImg={currentLogo.img} />
                <span className="font-bold text-xs tracking-wide truncate">{getTranslation(lang, 'miraSecurity')}</span>
                {effectivePhase === 'chat' && (
                  <span className="text-[9px] bg-white/20 px-1.5 py-0.5 rounded-full font-medium">Chat</span>
                )}
              </div>

              {/* Header Action Controls: Resize Toggle & Close */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={toggleCompactMode}
                  className="px-2 py-0.5 rounded bg-white/20 hover:bg-white/30 text-[10px] font-semibold transition-colors flex items-center gap-1"
                  title={isCompact ? "Expand widget" : "Compact view"}
                >
                  {isCompact ? '📐 Expand' : '🔍 Compact'}
                </button>
                <button
                  onClick={toggleWidget}
                  className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors text-xs font-bold"
                  title="Close widget"
                >×</button>
              </div>
            </div>

            {/* ══════════════════════════════════════════════════
                CHAT PHASE — slides in from the right
            ══════════════════════════════════════════════════ */}
            <AnimatePresence mode="wait">
              {effectivePhase === 'chat' && (
                <motion.div
                  key="chat"
                  initial={{ x: '100%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: '100%', opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 38 }}
                  className="flex-1 flex flex-col min-h-0"
                >
                  <MiraChatPanel
                    result={result}
                    onBack={handleBackToSummary}
                    initialQuestion={chatInitialQuestion}
                    lang={lang}
                    isCompact={isCompact}
                  />
                </motion.div>
              )}

              {/* ══════════════════════════════════════════════
                  SUMMARY / IDLE / LOADING
              ══════════════════════════════════════════════ */}
              {effectivePhase !== 'chat' && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col flex-1 min-h-0 overflow-hidden"
                >
                  {/* Error */}
                  {error && !isLoading && (
                    <div className="m-4 bg-red-50 border border-red-200 rounded-xl p-3">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-sm font-bold text-red-800">{error.title}</p>
                        <button onClick={dismissError} className="text-red-400 hover:text-red-600 text-lg leading-none">×</button>
                      </div>
                      <p className="text-xs text-red-700 mb-1">{error.message}</p>
                      <p className="text-xs text-red-500">{error.hint}</p>
                      {error.retryable && (
                        <button onClick={handleScan} className="mt-2 w-full py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 transition-colors">
                          Try Again
                        </button>
                      )}
                    </div>
                  )}

                  {/* Searching State with 3rd Mascot (Ghost with Magnifying Glass) */}
                  {isLoading && (
                    <div className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                      <div className="relative flex items-center justify-center">
                        <div className="absolute w-20 h-20 rounded-full bg-purple-500/20 animate-ping" />
                        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg relative z-10 p-2">
                          <RenderMiraLogo state="searching" className="w-12 h-12" customImg={currentLogo.img} />
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-700 tracking-wide animate-pulse">
                        {getTranslation(lang, 'scanning') || 'Scanning...'}
                      </span>
                    </div>
                  )}

                  {/* ── RISK SUMMARY (Phase 1) ──────────────── */}
                  {effectivePhase === 'summary' && result && (
                    <div className="flex flex-col flex-1 min-h-0">

                      {/* Risk badge strip */}
                      <div
                        className="mx-4 mt-4 rounded-xl px-3 py-2.5 flex items-center gap-3 flex-shrink-0"
                        style={{ backgroundColor: rc.bg, border: `1.5px solid ${rc.border}` }}
                      >
                        <span className="text-2xl flex-shrink-0">{icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: rc.text + '22', color: rc.text }}
                            >
                              {getTranslation(lang, result.riskLevel.toLowerCase()) || result.riskLevel} RISK
                            </span>
                            <span className="text-[10px] font-bold" style={{ color: rc.text }}>
                              {result.confidenceScore}% confidence
                            </span>
                          </div>
                          <p className="text-xs font-bold text-gray-800 mt-0.5 truncate">{result.attackType}</p>
                        </div>
                      </div>

                      {/* Compact scrollable detail area */}
                      <div className="flex-1 overflow-y-auto px-3 pt-2 pb-1 space-y-2 min-h-0">

                        {/* Short Explanation — 3-line clamp */}
                        <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
                          <h4 className="text-[9px] font-black uppercase tracking-wider text-gray-400 mb-1">
                            🔍 {isSafe ? "Why it's safe" : 'What we found'}
                          </h4>
                          <p className="text-[11px] text-gray-700 leading-snug line-clamp-3">{result.explanation}</p>
                        </div>

                        {/* Red Flags — max 3 */}
                        {result.indicators?.length > 0 && (
                          <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
                            <h4 className="text-[9px] font-black uppercase tracking-wider text-gray-400 mb-1">
                              🚩 Red Flags
                            </h4>
                            <ul className="space-y-1">
                              {result.indicators.slice(0, 3).map((item, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-[11px] text-gray-700">
                                  <span className="mt-0.5 flex-shrink-0" style={{ color: rc.text }}>•</span>
                                  <span className="line-clamp-1">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Top action only */}
                        {result.recommendedActions?.length > 0 && (
                          <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
                            <h4 className="text-[9px] font-black uppercase tracking-wider text-gray-400 mb-1">
                              ✅ What to do
                            </h4>
                            <p className="text-[11px] text-gray-700 leading-snug line-clamp-2">
                              {result.recommendedActions[0]}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Fixed bottom dock: bubbles + input + scan again */}
                      <div className="px-4 pt-3 pb-4 flex-shrink-0 border-t border-gray-100 space-y-2.5 bg-white">

                        {/* Label */}
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Ask Mira about this
                        </p>

                        {/* Question bubbles */}
                        <div className="flex flex-wrap gap-1.5">
                          {bubbles.map(({ label, full }) => (
                            <button
                              key={label}
                              onClick={() => openChat(full)}
                              className="text-[10px] font-semibold px-3 py-1.5 rounded-full
                                border border-indigo-200 bg-indigo-50 text-indigo-700
                                hover:bg-indigo-100 hover:border-indigo-300 hover:scale-105
                                active:scale-95 transition-all cursor-pointer"
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        {/* Chat text input */}
                        <form onSubmit={handleChatSubmit} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={chatInputValue}
                            onChange={e => setChatInputValue(e.target.value)}
                            placeholder="Ask Mira anything..."
                            className="flex-1 text-xs bg-gray-50 border border-gray-200 rounded-full
                              px-3 py-2 outline-none focus:border-indigo-400 focus:ring-1
                              focus:ring-indigo-200 transition-all placeholder:text-gray-400"
                          />
                          <button
                            type="submit"
                            disabled={!chatInputValue.trim()}
                            className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600
                              text-white flex items-center justify-center text-sm
                              hover:shadow-md hover:shadow-indigo-300/50 transition-all
                              disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                          >↑</button>
                        </form>

                        {/* Scan again */}
                        <button
                          onClick={handleScan}
                          className="w-full py-2 bg-gray-100 text-gray-600 text-xs font-medium rounded-xl hover:bg-gray-200 transition-colors"
                        >
                          {getTranslation(lang, 'scanAgain')}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Idle state — Normal ghost mascot */}
                  {!isLoading && !result && !error && (
                    <div className="p-4 text-center space-y-3">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg mx-auto p-1.5">
                        <RenderMiraLogo state="normal" className="w-10 h-10" />
                      </div>
                      <p className="text-sm font-semibold text-gray-700">{getTranslation(lang, 'readyToScan')}</p>
                      <p className="text-xs text-gray-400">{getTranslation(lang, 'readyDesc')}</p>
                      <button
                        onClick={handleScan}
                        className="w-full py-2.5 rounded-xl text-white text-sm font-bold
                          bg-gradient-to-r from-indigo-600 to-purple-600
                          hover:shadow-lg hover:shadow-indigo-500/30 active:scale-[0.98] transition-all"
                      >
                        {getTranslation(lang, 'scanNow')}
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="relative mt-1">
<button
            type="button"
            aria-label={getTranslation(lang, isExpanded ? 'miraClose' : 'miraOpen')}
            aria-expanded={isExpanded}
            aria-controls="mira-panel"
            onPointerDown={(event) => {
              pressOrigin.current = { x: event.clientX, y: event.clientY };
            }}
            onClick={activateMira}
            className="block cursor-grab rounded-[42%] border-0 bg-transparent p-0 active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#6d7488]"
          >
            <MiraMascot emotion={emotion} badge={badge} bounceSignal={bounceSignal} size={84} />
          </button>
        </div>
      </motion.div>
    </>
  );
}

