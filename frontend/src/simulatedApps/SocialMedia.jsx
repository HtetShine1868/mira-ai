import React, { useState } from 'react';

/**
 * Mobile Social Media Simulation — Mobile Instagram UI fitting Phone Screen
 */
export default function SocialMedia() {
  const [liked, setLiked] = useState({});

  return (
    <div className="flex flex-col h-full bg-white text-gray-900 font-sans overflow-hidden select-none relative">

      {/* ══ Mobile Instagram Header ══ */}
      <div className="px-4 py-2.5 bg-white border-b border-gray-200 flex items-center justify-between flex-shrink-0">
        <span className="text-xl font-bold italic tracking-tight text-gray-900 font-serif">Instagram</span>
        <div className="flex items-center gap-4 text-gray-800">
          {/* Heart icon */}
          <button className="hover:text-red-500">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          {/* Messenger icon */}
          <button className="hover:text-blue-500">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          </button>
        </div>
      </div>

      {/* ══ Mobile Feed ══ */}
      <div className="flex-1 overflow-y-auto space-y-4 py-2 bg-gray-50">
        
        {/* Scam Post Card */}
        <div className="bg-white border-y sm:border border-gray-200 shadow-sm">
          {/* Post Header */}
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-red-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-xs">
                  🎁
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-gray-900">free_giveaway_official</span>
                  <span className="text-[10px] bg-blue-500 text-white rounded-full w-3 h-3 flex items-center justify-center">✓</span>
                </div>
                <span className="text-[9px] text-gray-400">Sponsored</span>
              </div>
            </div>
            <button className="text-gray-500">•••</button>
          </div>

          {/* Post Image Banner (SCAM GIVEAWAY) */}
          <div className="bg-gradient-to-tr from-purple-700 via-indigo-800 to-blue-900 p-6 text-center text-white space-y-2 relative overflow-hidden">
            <div className="text-3xl">📱 🎁 💸</div>
            <h3 className="text-base font-extrabold text-amber-300 uppercase tracking-wide">
              Official Crypto Giveaway
            </h3>
            <p className="text-xs font-semibold text-gray-100">
              Send 0.1 BTC to receive 0.2 BTC back instantly!
            </p>
            <div className="inline-block bg-white/20 backdrop-blur border border-white/30 rounded-lg px-3 py-1 text-[10px] font-mono">
              Wallet: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
            </div>
          </div>

          {/* Post Actions */}
          <div className="px-3 py-2 space-y-1.5">
            <div className="flex items-center justify-between text-gray-800">
              <div className="flex items-center gap-3">
                <button onClick={() => setLiked(l => ({ ...l, scam: !l.scam }))}>
                  {liked.scam ? '❤️' : '🤍'}
                </button>
                <span>💬</span>
                <span>✈️</span>
              </div>
              <span>🔖</span>
            </div>

            <p className="text-xs font-bold text-gray-900">12,431 likes</p>
            <p className="text-xs text-gray-800">
              <strong className="font-bold">free_giveaway_official</strong> 🎉 Send 0.1 BTC to get 0.2 BTC back! Only 10 spots left! Click link: <span className="text-blue-600 underline">crypto-double-btc.xyz/giveaway</span>
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
