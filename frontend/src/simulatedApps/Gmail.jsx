import React from 'react';

/**
 * Gmail Mobile App Simulation — Modern Mobile Gmail layout for phone screens
 */
export default function Gmail() {
  return (
    <div className="flex flex-col h-full bg-[#f8faef] text-gray-900 font-sans overflow-hidden select-none relative">

      {/* ══ Mobile Top Search Bar ══ */}
      <div className="px-3 pt-2 pb-1 bg-[#f8faef] flex-shrink-0">
        <div className="bg-[#e9eef6] rounded-full px-3 py-2 flex items-center justify-between shadow-sm border border-gray-200/50">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <button className="text-gray-600 hover:text-gray-900 p-0.5">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
            </button>
            <span className="text-xs text-gray-600 font-medium truncate">Search in mail</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-[#003087] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
            P
          </div>
        </div>
      </div>

      {/* ══ Mobile Email Detail Header Bar ══ */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200/60 bg-[#f8faef] flex-shrink-0">
        <div className="flex items-center gap-2">
          <button className="text-gray-700 hover:text-black p-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
          <span className="text-xs font-bold text-gray-800">Inbox</span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-3 text-gray-600">
          <button className="hover:text-gray-900"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z"/></svg></button>
          <button className="hover:text-gray-900"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zm2.46-7.12l1.41-1.41L12 12.59l2.12-2.12 1.41 1.41L13.41 14l2.12 2.12-1.41 1.41L12 15.41l-2.12 2.12-1.41-1.41L10.59 14l-2.13-2.12zM15.5 4l-1-1h-5l-1 1H5v2h14V4z"/></svg></button>
          <button className="hover:text-gray-900"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg></button>
          <button className="hover:text-gray-900"><svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>
        </div>
      </div>

      {/* ══ Email Body Content ══ */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-white">
        
        {/* Subject */}
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-base font-semibold text-gray-900 leading-snug">
            ⚠️ Action Required: Your PayPal account has been permanently limited
          </h1>
          <button className="text-gray-400 hover:text-amber-500 mt-1 flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </button>
        </div>

        {/* Sender Info Row */}
        <div className="flex items-center gap-3 py-1">
          <div className="w-9 h-9 rounded-full bg-[#003087] text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
            P
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900 truncate">PayPal Security Center</span>
              <span className="text-[10px] text-gray-500 flex-shrink-0">7:12 AM</span>
            </div>
            <p className="text-[11px] text-gray-500 truncate">to me ▾</p>
          </div>
        </div>

        {/* Email Content Box */}
        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm mt-2">
          
          {/* Header Banner */}
          <div className="bg-[#003087] px-4 py-3 flex items-center gap-2">
            <span className="text-lg font-bold text-white italic">Pay</span>
            <span className="text-lg font-bold text-[#009cde] italic">Pal</span>
          </div>

          <div className="p-4 space-y-3 bg-white text-xs leading-relaxed text-gray-700">
            <p className="font-semibold text-gray-900">Hello, valued customer,</p>
            
            <p>
              We noticed <strong className="text-gray-900">unusual activity</strong> on your account. Access has been <strong className="text-red-600">temporarily limited</strong> until you verify your identity.
            </p>

            {/* Alert Box */}
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 space-y-1 text-[11px]">
              <p className="font-bold text-amber-800 flex items-center gap-1.5">
                <span>⚠️</span> Account Limitation Notice
              </p>
              <ul className="text-amber-900 space-y-0.5 pl-3 list-disc">
                <li>Login attempt from <strong>Lagos, Nigeria (IP 45.33.32.156)</strong></li>
                <li>3 failed password attempts</li>
              </ul>
            </div>

            <p className="text-red-600 font-semibold text-[11px]">
              Restore your account within 24 hours to prevent permanent account suspension.
            </p>

            {/* Fake Verification Input Fields */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2">
              <p className="font-bold text-[11px] text-gray-800">Verification Details Required</p>
              <div className="space-y-1.5">
                <div>
                  <label className="text-[10px] text-gray-500">Full Name</label>
                  <div className="bg-white border border-gray-300 rounded px-2 py-1 text-[11px] text-gray-400">Enter full legal name</div>
                </div>
                <div>
                  <label className="text-[10px] text-gray-500">Credit Card & CVV</label>
                  <div className="bg-red-50 border border-red-300 rounded px-2 py-1 text-[11px] text-red-400">XXXX XXXX XXXX XXXX</div>
                </div>
              </div>
            </div>

            {/* Phishing CTA Button */}
            <div className="pt-2 text-center">
              <a href="#" onClick={e => e.preventDefault()}
                 className="inline-block bg-[#0070ba] text-white font-bold px-6 py-2.5 rounded-full text-xs shadow hover:bg-[#005ea6]">
                Restore My Account Now
              </a>
              <p className="text-[9px] text-gray-400 font-mono mt-1.5 truncate">
                https://paypal-account-restore.secure-verify-now.xyz/auth
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Mobile Action Buttons */}
        <div className="flex items-center gap-2 pt-2 pb-6">
          <button className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-full border border-gray-300 flex items-center justify-center gap-1.5">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/></svg>
            Reply
          </button>
          <button className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-full border border-gray-300 flex items-center justify-center gap-1.5">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M12 8V4l8 8-8 8v-4H4V8z"/></svg>
            Forward
          </button>
        </div>

      </div>

    </div>
  );
}
