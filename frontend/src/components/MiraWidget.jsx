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

const POSITION_KEY = 'mira-widget-offset';

/**
 * MiraWidget — Floating cybersecurity assistant widget.
 *
 * Phase 1 (summary): Full rich risk report — explanation, indicators,
 *   recommended actions, severity grid — with question bubbles + chat input.
 * Phase 2 (chat): Slides in from the right. Mira answers and you can keep chatting.
 */
export default function MiraWidget({ activeApp, lang }) {
  const [isExpanded, setIsExpanded] = useState(false);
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
        className="absolute bottom-5 right-5 z-[99] flex flex-col items-end"
        style={{ x, y, userSelect: 'none' }}
      >
<span className="sr-only" role="status">{getTranslation(lang, statusKey)}</span>

        {isExpanded && (
          /* ── Expanded Panel ──────────────────────────────────── */
          <div
            id="mira-panel"
            onPointerDown={(event) => event.stopPropagation()}
            className="mira-panel-in bg-white rounded-2xl shadow-2xl shadow-black/20 border border-gray-200
              flex flex-col overflow-hidden"
            style={{
              width: 300,
              height: effectivePhase === 'chat' ? 420 : 'auto',
              maxHeight: 470,
            }}
          >
            {/* ── Header ─────────────────────────────────────── */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">🛡️</span>
                <span className="font-bold text-sm tracking-wide">{getTranslation(lang, 'miraSecurity')}</span>
                {effectivePhase === 'chat' && (
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-medium">Chat</span>
                )}
              </div>
              <button
                onClick={toggleWidget}
                className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors text-sm font-bold"
              >×</button>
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

                  {/* Loading */}
                  {isLoading && (
                    <div className="p-4"><LoadingAnimation step={loadingStep} /></div>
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

                      {/* Scrollable detail area */}
                      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-1 space-y-3 min-h-0">

                        {/* Explanation */}
                        <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                          <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                            🔍 {isSafe ? "Why it's safe" : 'What we found'}
                          </h4>
                          <p className="text-xs text-gray-700 leading-relaxed">{result.explanation}</p>
                        </div>

                        {/* Indicators */}
                        {result.indicators?.length > 0 && (
                          <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                            <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                              🚩 {getTranslation(lang, 'indicators') || 'Red Flags'}
                            </h4>
                            <ul className="space-y-1.5">
                              {result.indicators.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="mt-0.5 flex-shrink-0" style={{ color: rc.text }}>•</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Recommended Actions */}
                        {result.recommendedActions?.length > 0 && (
                          <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                            <h4 className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                              ✅ {getTranslation(lang, 'actions') || 'What to do'}
                            </h4>
                            <ul className="space-y-1.5">
                              {result.recommendedActions.map((action, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="mt-0.5 text-green-500 flex-shrink-0">✓</span>
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Severity breakdown grid */}
                        {result.severityBreakdown && (
                          <div className="grid grid-cols-3 gap-2">
                            {Object.entries(result.severityBreakdown).map(([key, val]) => (
                              <div key={key} className="bg-gray-50 border border-gray-100 rounded-xl py-2 px-1 text-center">
                                <p className="text-[9px] uppercase font-bold text-gray-400 leading-tight">
                                  {getTranslation(lang, key) || key}
                                </p>
                                <p className="text-[11px] font-black mt-0.5" style={{ color: sevColor(val) }}>{val}</p>
                              </div>
                            ))}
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

                  {/* Idle state */}
                  {!isLoading && !result && !error && (
                    <div className="p-4 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg mx-auto">
                        <span className="text-2xl">🛡️</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-700">{getTranslation(lang, 'readyToScan')}</p>
                      <p className="text-xs text-gray-400">{getTranslation(lang, 'readyDesc')}</p>
                      <button
                        onClick={handleScan}
                        className="w-full py-3 rounded-xl text-white text-sm font-bold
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

