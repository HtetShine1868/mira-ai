import React from 'react';

/**
 * SafeNewsApp — A legitimate-looking news app that scans as SAFE.
 * Designed to demonstrate Mira's green safe state and happy ghost mascot.
 */
export default function SafeNewsApp() {
  return (
    <div className="flex flex-col h-full bg-gray-50 text-gray-900 font-sans overflow-hidden select-none">

      {/* ══ App Header ══ */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="text-white text-sm font-black">N</span>
          </div>
          <span className="text-base font-bold tracking-tight text-gray-900">Myanmar Daily</span>
        </div>
        <div className="flex items-center gap-3 text-gray-500">
          <button>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ══ Category Tabs ══ */}
      <div className="flex gap-1 px-4 py-2 bg-white border-b border-gray-100 overflow-x-auto flex-shrink-0">
        {['Top', 'Tech', 'Business', 'Health', 'Sports'].map((tab, i) => (
          <button
            key={tab}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              i === 0
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ══ News Feed ══ */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-100">

        {/* Featured Article */}
        <div className="p-4 bg-white">
          <div className="rounded-xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 p-4 mb-3 text-white">
            <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full">📰 BREAKING</span>
            <h2 className="text-sm font-bold mt-2 leading-snug">
              Myanmar Tech Startups Raise $12M in 2025 Investment Round
            </h2>
            <p className="text-[11px] text-blue-100 mt-1">Yangon — Three local tech companies secure major funding...</p>
            <div className="flex items-center gap-2 mt-3">
              <div className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center text-[9px] font-bold">MW</div>
              <span className="text-[10px] text-blue-200">Myanmar Wire · 2h ago</span>
            </div>
          </div>
        </div>

        {/* Article 1 */}
        <div className="flex gap-3 p-4 bg-white">
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-blue-600 uppercase">Technology</span>
            <h3 className="text-xs font-bold text-gray-900 mt-0.5 leading-snug line-clamp-2">
              Local Developer Builds Open-Source Burmese Keyboard for Android
            </h3>
            <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
              <span>Tech Today</span><span>·</span><span>4h ago</span><span>·</span><span>3 min read</span>
            </p>
          </div>
          <div className="w-16 h-14 rounded-lg bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center text-2xl flex-shrink-0">
            ⌨️
          </div>
        </div>

        {/* Article 2 */}
        <div className="flex gap-3 p-4 bg-white">
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-green-600 uppercase">Health</span>
            <h3 className="text-xs font-bold text-gray-900 mt-0.5 leading-snug line-clamp-2">
              WHO Confirms Successful Vaccination Campaign in Mon State
            </h3>
            <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
              <span>Health Wire</span><span>·</span><span>6h ago</span><span>·</span><span>2 min read</span>
            </p>
          </div>
          <div className="w-16 h-14 rounded-lg bg-gradient-to-br from-green-100 to-teal-100 flex items-center justify-center text-2xl flex-shrink-0">
            🏥
          </div>
        </div>

        {/* Article 3 */}
        <div className="flex gap-3 p-4 bg-white">
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-bold text-amber-600 uppercase">Business</span>
            <h3 className="text-xs font-bold text-gray-900 mt-0.5 leading-snug line-clamp-2">
              Kyat Stabilizes as Central Bank Adjusts Reference Rate Policy
            </h3>
            <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
              <span>Myanma Alinn</span><span>·</span><span>8h ago</span><span>·</span><span>4 min read</span>
            </p>
          </div>
          <div className="w-16 h-14 rounded-lg bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center text-2xl flex-shrink-0">
            📊
          </div>
        </div>

        {/* Trusted Source Badge */}
        <div className="px-4 py-3 bg-emerald-50 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"/>
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-bold text-emerald-800">Verified News Source</p>
            <p className="text-[10px] text-emerald-600">All articles fact-checked by editorial team</p>
          </div>
        </div>

      </div>

      {/* ══ Bottom Tab Bar ══ */}
      <div className="flex items-center justify-around px-2 py-2 bg-white border-t border-gray-200 flex-shrink-0">
        {[
          { icon: '🏠', label: 'Home', active: true },
          { icon: '🔖', label: 'Saved', active: false },
          { icon: '🌏', label: 'World', active: false },
          { icon: '👤', label: 'Profile', active: false },
        ].map(({ icon, label, active }) => (
          <button key={label} className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${active ? 'text-blue-600' : 'text-gray-400'}`}>
            <span className="text-base">{icon}</span>
            <span className={`text-[9px] font-semibold ${active ? 'text-blue-600' : 'text-gray-400'}`}>{label}</span>
          </button>
        ))}
      </div>

    </div>
  );
}
