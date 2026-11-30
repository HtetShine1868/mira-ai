import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GhostMascotSafe } from '../components/MiraLogos';

/**
 * Home — Mira AI onboarding splash with two tabs:
 *   1. Language selection
 *   2. Add to Phone (PWA install guide)
 */
export default function Home() {
  const [activeTab, setActiveTab]     = useState('language');   // 'language' | 'install'
  const [selectedLang, setSelectedLang] = useState('en');
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled]     = useState(false);
  const navigate = useNavigate();

  /* ── Capture PWA install prompt ──────────────────────────────── */
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setInstalled(true));
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') setInstalled(true);
      setDeferredPrompt(null);
    }
  };

  const handleNext = () => navigate(`/demo?lang=${selectedLang}`);

  /* ── Detect iOS for manual install instructions ───────────────── */
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isAndroid = /android/i.test(navigator.userAgent);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-900 text-white flex flex-col relative overflow-hidden">

      {/* ── Ambient background glows ────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-indigo-500/8 rounded-full blur-3xl" />
      </div>

      {/* ── App Brand Header ─────────────────────────────────────── */}
      <header className="relative z-10 flex flex-col items-center pt-14 pb-6 px-6">
        {/* Ghost mascot in glowing circle */}
        <div className="relative mb-4">
          <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-xl scale-110 animate-pulse" />
          <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 shadow-2xl shadow-indigo-500/40 flex items-center justify-center p-1.5">
            <GhostMascotSafe className="w-14 h-14 drop-shadow-lg" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent">
          Mira AI
        </h1>
        <p className="text-indigo-300/70 text-xs font-semibold tracking-widest uppercase mt-1">
          Cyber Safety Companion
        </p>
      </header>

      {/* ── Two-Tab Pill Switcher ──────────────────────────────────── */}
      <div className="relative z-10 flex justify-center px-6 mb-6">
        <div className="flex bg-white/[0.06] border border-white/10 rounded-full p-1 gap-1 shadow-inner w-full max-w-sm">
          <button
            onClick={() => setActiveTab('language')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
              activeTab === 'language'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span className="text-base">🌐</span>
            <span>Language</span>
          </button>
          <button
            onClick={() => setActiveTab('install')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
              activeTab === 'install'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span className="text-base">📲</span>
            <span>Add to Phone</span>
          </button>
        </div>
      </div>

      {/* ── Tab Content Area ─────────────────────────────────────── */}
      <main className="relative z-10 flex-1 max-w-sm w-full mx-auto px-6 flex flex-col">

        {/* ════ TAB 1: LANGUAGE ════ */}
        {activeTab === 'language' && (
          <div className="flex flex-col gap-4 animate-[slideUp_0.22s_ease-out]">
            <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-5 shadow-2xl">
              <h2 className="text-base font-bold text-white mb-0.5">Select Language</h2>
              <p className="text-xs text-indigo-300/60 mb-5">ဘာသာစကား ရွေးချယ်ပါ</p>

              <div className="space-y-3 mb-6">
                {/* English */}
                <button
                  onClick={() => setSelectedLang('en')}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left ${
                    selectedLang === 'en'
                      ? 'bg-gradient-to-r from-indigo-600/25 to-purple-600/20 border-indigo-500 shadow-lg shadow-indigo-500/15'
                      : 'bg-white/[0.02] border-white/8 hover:border-white/20'
                  }`}
                >
                  <span className="text-2xl">🇬🇧</span>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-white">English</p>
                    <p className="text-xs text-gray-400 mt-0.5">Use English interface</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selectedLang === 'en' ? 'border-indigo-400 bg-indigo-500' : 'border-gray-600'}`}>
                    {selectedLang === 'en' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </button>

                {/* Myanmar */}
                <button
                  onClick={() => setSelectedLang('mm')}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 text-left ${
                    selectedLang === 'mm'
                      ? 'bg-gradient-to-r from-indigo-600/25 to-purple-600/20 border-indigo-500 shadow-lg shadow-indigo-500/15'
                      : 'bg-white/[0.02] border-white/8 hover:border-white/20'
                  }`}
                >
                  <span className="text-2xl">🇲🇲</span>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-white">မြန်မာဘာသာ</p>
                    <p className="text-xs text-gray-400 mt-0.5">မြန်မာစာဖြင့် သုံးမည်</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selectedLang === 'mm' ? 'border-indigo-400 bg-indigo-500' : 'border-gray-600'}`}>
                    {selectedLang === 'mm' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </button>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600
                  hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98]
                  transition-all duration-200 font-bold text-sm"
              >
                {selectedLang === 'en' ? 'Get Started →' : 'စတင်အသုံးပြုမည် →'}
              </button>
            </div>

            {/* Skip to demo hint */}
            <p className="text-center text-xs text-gray-500">
              Tap <span className="text-indigo-400 font-semibold">📲 Add to Phone</span> to install Mira on your device
            </p>
          </div>
        )}

        {/* ════ TAB 2: ADD TO PHONE ════ */}
        {activeTab === 'install' && (
          <div className="flex flex-col gap-4 animate-[slideUp_0.22s_ease-out]">

            {/* Install Card */}
            <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-5 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <GhostMascotSafe className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">Mira AI</h2>
                  <p className="text-xs text-indigo-300/70">mira-ai.app</p>
                </div>
                {installed ? (
                  <span className="ml-auto text-xs bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full font-semibold">
                    ✓ Installed
                  </span>
                ) : deferredPrompt ? (
                  <button
                    onClick={handleInstall}
                    className="ml-auto px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-full shadow-md hover:scale-105 active:scale-95 transition-all"
                  >
                    Install
                  </button>
                ) : null}
              </div>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {['Works Offline', 'No App Store', 'Instant Access', 'Home Screen Icon'].map(f => (
                  <span key={f} className="text-[10px] font-semibold bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full">
                    {f}
                  </span>
                ))}
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                Add Mira to your phone's home screen for instant one-tap access — just like a native app, without needing the App Store.
              </p>
            </div>

            {/* Step-by-step install guides */}
            {isIOS && (
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-indigo-300">📱 iPhone / iPad</h3>
                {[
                  { icon: '1️⃣', text: 'Tap the Share icon at the bottom of Safari  ⬆' },
                  { icon: '2️⃣', text: 'Scroll down and tap "Add to Home Screen"' },
                  { icon: '3️⃣', text: 'Tap "Add" in the top-right corner' },
                  { icon: '4️⃣', text: 'Mira appears on your home screen instantly!' },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-start gap-3 text-xs text-gray-300">
                    <span className="flex-shrink-0">{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            )}

            {(isAndroid || !isIOS) && (
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-indigo-300">🤖 Android</h3>
                {[
                  { icon: '1️⃣', text: 'Open Chrome and tap the ⋮ menu (top-right)' },
                  { icon: '2️⃣', text: 'Tap "Add to Home screen"' },
                  { icon: '3️⃣', text: 'Confirm by tapping "Add"' },
                  { icon: '4️⃣', text: 'Mira icon appears on your home screen!' },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-start gap-3 text-xs text-gray-300">
                    <span className="flex-shrink-0">{icon}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            )}

            {/* What you get section */}
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-indigo-300 mb-3">✨ What You Get</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: '🛡️', label: 'Scam Detection', desc: 'Scan any screen instantly' },
                  { icon: '🤖', label: 'AI Chat', desc: 'Ask Mira anything' },
                  { icon: '⚡', label: 'Fast Access', desc: '1-tap from home screen' },
                  { icon: '🔒', label: 'Private', desc: 'No data stored' },
                ].map(({ icon, label, desc }) => (
                  <div key={label} className="flex items-start gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="text-base flex-shrink-0">{icon}</span>
                    <div>
                      <p className="text-[11px] font-bold text-white">{label}</p>
                      <p className="text-[10px] text-gray-400">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue to app */}
            <button
              onClick={handleNext}
              className="w-full py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white text-sm font-bold
                hover:bg-white/15 active:scale-[0.98] transition-all"
            >
              Skip & Open Demo →
            </button>
          </div>
        )}
      </main>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer className="relative z-10 text-center py-6 mt-4 border-t border-white/5 flex-shrink-0">
        <p className="text-[10px] text-gray-600">
          © {new Date().getFullYear()} Mira AI · Hackathon Prototype · Powered by Gemini Vision
        </p>
      </footer>
    </div>
  );
}
