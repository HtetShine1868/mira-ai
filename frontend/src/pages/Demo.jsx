import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import MiraWidget from '../components/MiraWidget';
import { getTranslation } from '../utils/translations';

// Simulated Apps
import Gmail     from '../simulatedApps/Gmail';
import Telegram  from '../simulatedApps/Telegram';
import Browser   from '../simulatedApps/Browser';
import Banking   from '../simulatedApps/Banking';
import SocialMedia from '../simulatedApps/SocialMedia';
import SafeNewsApp from '../simulatedApps/SafeNewsApp';

const APPS = [
  { id: 'gmail',    name: 'Gmail',    icon: '📧', color: '#EA4335', bg: '#fce8e6', component: Gmail },
  { id: 'telegram', name: 'Telegram', icon: '✈️',  color: '#2AABEE', bg: '#e3f2fd', component: Telegram },
  { id: 'browser',  name: 'Browser',  icon: '🌐', color: '#4285F4', bg: '#e8f0fe', component: Browser },
  { id: 'banking',  name: 'Banking',  icon: '🏦', color: '#34a853', bg: '#e6f4ea', component: Banking },
  { id: 'social',   name: 'Social',   icon: '📸', color: '#E1306C', bg: '#fce4ec', component: SocialMedia },
  { id: 'news',     name: 'News',     icon: '📰', color: '#0ea5e9', bg: '#e0f2fe', component: SafeNewsApp },
  { id: 'maps',     name: 'Maps',     icon: '🗺️',  color: '#FBBC04', bg: '#fff8e1', component: null },
  { id: 'youtube',  name: 'YouTube',  icon: '▶️',  color: '#FF0000', bg: '#ffebee', component: null },
  { id: 'settings', name: 'Settings', icon: '⚙️',  color: '#9e9e9e', bg: '#f5f5f5', component: null },
];

/* ── Clock ───────────────────────────────────────────────────────── */
function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/* ── Android status bar icons matching user screenshot ────────────────────────────────────── */
function StatusBar({ light = false }) {
  const time = useClock();
  const fg   = light ? 'text-white' : 'text-gray-800';
  return (
    <div className={`flex items-center justify-between px-4 pt-2 pb-1 select-none ${fg}`}
         style={{ fontSize: 11, fontWeight: 600 }}>
      {/* Time + notification icon */}
      <div className="flex items-center gap-1.5">
        <span>{time}</span>
        <span className="text-[9px] opacity-75">A</span>
      </div>

      {/* Network & Battery Status Icons */}
      <div className="flex items-center gap-2 text-[10px]">
        {/* 4.5G & Signal */}
        <div className="flex items-center gap-0.5">
          <span className="text-[9px] font-bold tracking-tighter opacity-90">4.5G</span>
          <svg width="13" height="10" viewBox="0 0 14 11" fill="currentColor">
            <rect x="0"  y="7" width="2.2" height="4"  rx="0.5" opacity="1"/>
            <rect x="3"  y="5" width="2.2" height="6"  rx="0.5" opacity="1"/>
            <rect x="6"  y="3" width="2.2" height="8"  rx="0.5" opacity="1"/>
            <rect x="9"  y="1" width="2.2" height="10" rx="0.5" opacity="1"/>
          </svg>
        </div>

        {/* WiFi */}
        <svg width="13" height="10" viewBox="0 0 24 18" fill="currentColor">
          <path d="M12 14.5a2 2 0 110 4 2 2 0 010-4zm0-5.5a8 8 0 016.36 3.14l-1.79 1.79A5.5 5.5 0 0012 11.5a5.5 5.5 0 00-4.57 2.43L5.64 12.14A8 8 0 0112 9zm0-5.5c4.42 0 8.41 1.79 11.31 4.69l-1.8 1.8A13.5 13.5 0 0012 6a13.5 13.5 0 00-9.51 3.99L.69 8.19A15.96 15.96 0 0112 3.5z"/>
        </svg>

        {/* Battery with 25% percentage */}
        <div className="flex items-center gap-1">
          <svg width="18" height="10" viewBox="0 0 20 12" fill="currentColor">
            <rect x="0" y="1" width="16" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            <rect x="1.5" y="2.5" width="4" height="7" rx="1"/>
            <rect x="17" y="3.5" width="2.5" height="5" rx="1"/>
          </svg>
          <span className="text-[10px] font-bold">25</span>
        </div>
      </div>
    </div>
  );
}

/* ── Android 3-Button Navigation Bar matching screenshot (||| ▢ <) ───── */
function NavBar({ onBack, hasApp, light = false }) {
  const fgColor = light ? '#ffffff' : '#4b5563';
  return (
    <div className="flex items-center justify-between px-10 py-2.5 flex-shrink-0 select-none bg-black/10 backdrop-blur-sm">
      {/* 1. Recents Button (|||) */}
      <button className="opacity-70 hover:opacity-100 transition-opacity flex flex-col justify-center gap-0.5" style={{ color: fgColor }}>
        <div className="flex gap-[3px]">
          <span className="w-[2px] h-3.5 bg-current rounded-full" />
          <span className="w-[2px] h-3.5 bg-current rounded-full" />
          <span className="w-[2px] h-3.5 bg-current rounded-full" />
        </div>
      </button>

      {/* 2. Home Button (Rounded Square / Pill) */}
      <button onClick={hasApp ? onBack : undefined} className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: fgColor }}>
        <div className="w-4 h-4 rounded-md border-2 border-current" />
      </button>

      {/* 3. Back Button (< Chevron) */}
      <button onClick={hasApp ? onBack : undefined} className={`opacity-70 hover:opacity-100 transition-opacity ${hasApp ? 'cursor-pointer' : ''}`} style={{ color: fgColor }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   Main Demo component
═══════════════════════════════════════════════════════════════════ */
export default function Demo() {
  const [activeApp, setActiveApp]   = useState(null);
  const [searchParams]              = useSearchParams();
  const lang                        = searchParams.get('lang') || 'en';
  const navigate                    = useNavigate();

  const openApp  = (app) => { if (app.component) setActiveApp(app); };
  const closeApp = ()    => setActiveApp(null);

  const ActiveComponent = activeApp?.component;

  return (
    /* ── Page background ── */
    <div className="min-h-screen flex flex-col items-center justify-center py-4 px-2 sm:px-4"
         style={{ background: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)' }}>

      {/* Back button outside phone */}
      <button
        onClick={() => navigate('/')}
        className="mb-4 flex items-center gap-2 text-white/60 hover:text-white text-xs sm:text-sm font-medium transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
        {getTranslation(lang, 'back')}
      </button>

      {/* ════ Responsive Android Phone Shell ════ */}
      <div className="relative select-none w-full max-w-[410px]"
           style={{
             /* outer phone body */
             background: 'linear-gradient(160deg,#2d2d2d 0%,#1a1a1a 60%,#111 100%)',
             borderRadius: 48,
             padding: '8px 5px',
             boxShadow: '0 0 0 1.5px #444, 0 35px 70px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)',
           }}>

        {/* Side buttons — power */}
        <div className="absolute right-[-4px] top-28 w-1.5 h-12 bg-gray-700 rounded-r-sm"/>
        {/* Volume up */}
        <div className="absolute left-[-4px] top-24 w-1.5 h-9 bg-gray-700 rounded-l-sm"/>
        {/* Volume down */}
        <div className="absolute left-[-4px] top-36 w-1.5 h-9 bg-gray-700 rounded-l-sm"/>

        {/* ── Inner screen glass ── */}
        <div
          style={{
            borderRadius: 40,
            overflow: 'hidden',
            background: '#fff',
            height: 'clamp(700px, 86vh, 830px)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* ── Active App ─────────────────────────────── */}
          {activeApp && ActiveComponent ? (
            <>
              {/* Status bar — dark on white app bg */}
              <div className="flex-shrink-0 bg-white">
                <StatusBar light={false}/>
              </div>

              {/* App content + Mira widget — THIS is screenshot target */}
              <div id="device-frame" className="flex-1 overflow-hidden relative">
                <ActiveComponent/>
                <MiraWidget key={`${activeApp.id}:${lang}`} activeApp={activeApp.id} lang={lang}/>
              </div>

              {/* Android nav */}
              <div className="flex-shrink-0 bg-white border-t border-gray-100">
                <NavBar onBack={closeApp} hasApp={true} light={false}/>
              </div>
            </>
          ) : (
            /* ── Android Home Screen ─────────────────── */
            <div
              id="device-frame"
              data-mira-screen="safe-home"
              className="flex-1 flex flex-col overflow-hidden"
              style={{
                backgroundImage: 'linear-gradient(180deg,rgba(4,12,35,0.18),rgba(4,12,35,0.36)), url("/starry-night-wallpaper.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: '#0c2454',
              }}
            >
              {/* Status bar — light on dark bg */}
              <StatusBar light={true}/>

              {/* Date + greeting */}
              <div className="text-center mt-3 mb-6 select-none">
                <p className="text-white/60 text-xs font-medium">
                  {new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
                <p className="text-white text-5xl font-thin tracking-tight mt-1">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>

              {/* App grid */}
              <div className="flex-1 px-6 pt-2">
                <div className="grid grid-cols-4 gap-x-3 gap-y-5">
                  {APPS.map(app => (
                    <button
                      key={app.id}
                      onClick={() => openApp(app)}
                      className="flex flex-col items-center gap-1.5 group"
                      disabled={!app.component}
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center text-2xl shadow-lg transition-all duration-150
                          ${app.component ? 'group-hover:scale-110 group-active:scale-90' : 'opacity-50'}
                        `}
                        style={{ backgroundColor: app.bg, border: `1px solid ${app.color}33` }}
                      >
                        {app.icon}
                      </div>
                      <span className="text-white/80 text-[10px] font-medium text-center leading-tight">{app.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mira hint */}
              <div className="mx-5 mb-3 mt-4 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-2.5 flex items-center gap-3">
                <span className="text-lg">🛡️</span>
                <p className="text-white/70 text-[11px] leading-snug">
                  {getTranslation(lang, 'hint')}
                </p>
              </div>

              {/* Dock */}
              <div className="mx-5 mb-3 bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl px-6 py-3 flex justify-around">
                {APPS.slice(0, 4).map(app => (
                  <button
                    key={app.id + '_dock'}
                    onClick={() => openApp(app)}
                    aria-label={`Open ${app.name}`} className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center text-xl shadow-md transition-all hover:scale-110 active:scale-90"
                    style={{ backgroundColor: app.bg }}
                    disabled={!app.component}
                  >
                    {app.icon}
                  </button>
                ))}
              </div>

              {/* Nav bar */}
              <NavBar onBack={null} hasApp={false} light={true}/>

              {/* Mira widget on home screen */}
              <MiraWidget key={`home:${lang}`} activeApp={null} lang={lang}/>
            </div>
          )}
        </div>
      </div>

      {/* Caption below phone */}
      <p className="mt-6 text-white/30 text-xs text-center">
        🛡️ {getTranslation(lang, 'miraSecurity')} · Tap an app to simulate a threat scan
      </p>
    </div>
  );
}
