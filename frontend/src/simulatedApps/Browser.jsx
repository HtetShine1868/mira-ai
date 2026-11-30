import React from 'react';

/**
 * Mobile Chrome Browser Simulation — Fits Mobile Phone Screen Width
 */
export default function Browser() {
  return (
    <div className="flex flex-col h-full bg-[#f2f2f2] text-gray-900 font-sans overflow-hidden select-none relative">

      {/* ══ Mobile Chrome Top Bar ══ */}
      <div className="bg-[#dee1e6] px-3 py-2 border-b border-gray-300 flex items-center gap-2 flex-shrink-0">
        {/* Home icon */}
        <button className="text-gray-700 hover:text-black p-0.5">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
        </button>

        {/* Mobile Address Bar */}
        <div className="flex-1 bg-white rounded-full px-3 py-1.5 border border-red-400/80 shadow-inner flex items-center gap-1.5 min-w-0">
          <span className="text-red-600 text-xs font-bold flex-shrink-0">⚠️</span>
          <span className="text-[10px] text-red-600 font-bold bg-red-50 px-1 rounded flex-shrink-0">Not secure</span>
          <span className="text-gray-300">|</span>
          <span className="text-xs text-gray-800 truncate font-mono">
            http://secure-microsoft-login.<strong className="text-red-600">account-verify.xyz</strong>
          </span>
        </div>

        {/* Tab count & 3-dots */}
        <div className="flex items-center gap-1 flex-shrink-0 text-gray-700">
          <div className="w-5 h-5 rounded border border-gray-700 text-[10px] font-bold flex items-center justify-center">
            2
          </div>
          <button className="p-0.5 text-gray-700 hover:text-black">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
          </button>
        </div>
      </div>

      {/* ══ Mobile Browser Web View ══ */}
      <div className="flex-1 overflow-y-auto p-4 bg-[#f2f2f2] flex flex-col items-center justify-center">
        
        {/* Spoofed Microsoft Login Card */}
        <div className="w-full max-w-[320px] bg-white rounded-xl p-6 shadow-md border border-gray-200 space-y-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 grid grid-cols-2 gap-0.5">
              <span className="bg-[#f25022]" />
              <span className="bg-[#7fba00]" />
              <span className="bg-[#00a4ef]" />
              <span className="bg-[#ffb900]" />
            </div>
            <span className="text-base font-semibold text-gray-700">Microsoft</span>
          </div>

          <h2 className="text-lg font-bold text-gray-900">Sign in</h2>
          <p className="text-xs text-gray-600">to continue to Microsoft 365 Security Verification</p>

          {/* Fake Login Inputs */}
          <div className="space-y-3 pt-1">
            <div>
              <label className="text-[11px] text-gray-600 block mb-1">Email, phone, or Skype</label>
              <input type="text" readOnly value="user@company.com" className="w-full text-xs border-b-2 border-[#0067b8] py-1 bg-transparent outline-none font-medium" />
            </div>

            <div>
              <label className="text-[11px] text-gray-600 block mb-1">Password</label>
              <input type="password" readOnly value="••••••••••••" className="w-full text-xs border-b border-gray-300 py-1 bg-transparent outline-none" />
            </div>

            {/* Suspicious Card Field inside fake sign-in */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-2.5 space-y-1">
              <span className="text-[10px] font-bold text-red-700 block">Required for Security Clearance:</span>
              <input type="text" readOnly value="4532 8901 2345 6789" className="w-full text-xs font-mono border border-red-300 rounded px-2 py-1 bg-white text-red-600" />
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2 bg-[#0067b8] text-white text-xs font-bold rounded shadow hover:bg-[#005da6]">
              Next & Verify Card
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
