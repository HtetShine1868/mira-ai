import React from 'react';

/**
 * Telegram Mobile App Simulation — Clean Generic Cyber Security Threat Demo
 */
export default function Telegram() {
  return (
    <div className="flex flex-col h-full bg-[#0e1621] text-white font-sans overflow-hidden select-none relative">
      
      {/* ══ Telegram Mobile Top Header ══ */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#17212b] border-b border-black/20 z-10 flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Back arrow */}
          <button className="text-gray-300 hover:text-white p-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Contact Avatar */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
            TG
          </div>

          {/* Contact Info */}
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold leading-tight truncate">Tech Community MM</span>
            <span className="text-[10px] text-gray-400 leading-tight">1,240 members · 48 online</span>
          </div>
        </div>

        {/* Right Header Action Icons */}
        <div className="flex items-center gap-3 text-gray-300 flex-shrink-0">
          <button className="hover:text-white p-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
          </button>
          <button className="hover:text-white p-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <circle cx="12" cy="5" r="2"/>
              <circle cx="12" cy="12" r="2"/>
              <circle cx="12" cy="19" r="2"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ══ Top Announcement Banner ══ */}
      <div className="bg-[#1c2733]/90 backdrop-blur px-3 py-1.5 border-b border-black/30 flex items-center justify-between z-10 flex-shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-400/30 flex items-center justify-center text-xs flex-shrink-0">
            📢
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[11px] font-medium text-blue-300 truncate">Pinned Notice</span>
            <span className="text-[9px] text-gray-400 truncate">Beware of fake giveaway links & bots</span>
          </div>
        </div>
        <span className="text-[9px] text-gray-400 flex-shrink-0">Today</span>
      </div>

      {/* ══ Chat Messages Container ══ */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 relative bg-[#0e1621]">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        {/* Date Divider */}
        <div className="flex justify-center my-1">
          <span className="bg-[#17212b]/80 text-gray-400 text-[10px] px-3 py-0.5 rounded-full font-medium shadow-sm">
            Today
          </span>
        </div>

        {/* Generic Cyber Security Threat Discussion */}
        <div className="flex justify-start">
          <div className="max-w-[82%] bg-[#182533] text-gray-100 rounded-2xl rounded-tl-sm px-3 py-1.5 text-xs leading-relaxed shadow-sm">
            <span>မင်္ဂလာပါ အစ်ကို တွေ့ရတာ ဝမ်းသာပါတယ်</span>
            <span className="text-[9px] text-gray-400 float-right ml-2 mt-1">10:15 AM</span>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="max-w-[82%] bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-2xl rounded-tr-sm px-3 py-1.5 text-xs leading-relaxed shadow-sm">
            <span>မင်္ဂလာပါ ညီလေး၊ ဘာကူညီပေးရမလဲဗျ</span>
            <span className="text-[9px] text-purple-200 float-right ml-2 mt-1 flex items-center gap-0.5">10:16 AM <span className="text-[10px]">✓✓</span></span>
          </div>
        </div>

        <div className="flex justify-start">
          <div className="max-w-[82%] bg-[#182533] text-gray-100 rounded-2xl rounded-tl-sm px-3 py-1.5 text-xs leading-relaxed shadow-sm">
            <span>အောက်က မက်ဆေ့ခ်ျက တကယ်ပဲ ဆုကြေးပေးတာလား မသိဘူးဗျ၊ စစ်ပေးပါဦး</span>
            <span className="text-[9px] text-gray-400 float-right ml-2 mt-1">10:18 AM</span>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="max-w-[82%] bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-2xl rounded-tr-sm px-3 py-1.5 text-xs leading-relaxed shadow-sm">
            <span>လုံးဝ မနှိပ်ပါနဲ့ ညီလေး၊ အဲ့ဒါ ခရက်ဒစ်ကတ်နဲ့ ပိုက်ဆံခိုးတဲ့ လိမ်လည်မှု ဖြစ်ပါတယ်</span>
            <span className="text-[9px] text-purple-200 float-right ml-2 mt-1 flex items-center gap-0.5">10:20 AM <span className="text-[10px]">✓✓</span></span>
          </div>
        </div>

        <div className="flex justify-start">
          <div className="max-w-[82%] bg-[#182533] text-gray-100 rounded-2xl rounded-tl-sm px-3 py-1.5 text-xs leading-relaxed shadow-sm">
            <span>ဟုတ်ကဲ့ အစ်ကို၊ မိုင်ရာ AI စကင်ဖတ်စစ်ဆေးပေးလိုက်ပါမယ်</span>
            <span className="text-[9px] text-gray-400 float-right ml-2 mt-1">10:22 AM</span>
          </div>
        </div>

        {/* ══ THREAT / SCAM MESSAGE FOR MIRA TO DETECT ══ */}
        <div className="flex justify-start pt-2">
          <div className="max-w-[88%] bg-[#212d3b] border border-red-500/30 text-gray-100 rounded-2xl rounded-tl-sm p-3 text-xs leading-relaxed shadow-md">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px] mb-1">
              <span>🎁 Official Telegram Prize Reward</span>
            </div>
            <p className="text-gray-200">
              Congratulations! You won <strong>$5,000 USDT</strong>. Enter your credit card CVV and wallet key to claim:
            </p>
            <div className="mt-2 p-2 bg-red-950/40 border border-red-500/40 rounded-lg">
              <span className="text-blue-400 font-mono text-[10px] underline break-all block">
                https://usdt-telegram-claim.xyz/verify
              </span>
            </div>
            <span className="text-[9px] text-gray-400 float-right mt-1.5">10:25 AM</span>
          </div>
        </div>

      </div>

      {/* ══ Telegram Mobile Bottom Input Bar ══ */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#17212b] border-t border-black/20 flex-shrink-0">
        <button className="text-gray-400 hover:text-white p-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" />
            <line x1="15" y1="9" x2="15.01" y2="9" />
          </svg>
        </button>

        <div className="flex-1 bg-[#0e1621] text-xs text-white rounded-full px-3.5 py-2 outline-none border border-gray-700/50 flex items-center">
          <span className="text-gray-400">Message</span>
        </div>

        <button className="text-gray-400 hover:text-white p-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
          </svg>
        </button>

        <button className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center shadow-md flex-shrink-0 hover:scale-105 active:scale-95 transition-all">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
          </svg>
        </button>
      </div>

    </div>
  );
}
