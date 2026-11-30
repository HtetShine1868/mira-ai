import React from 'react';

const TXS = [
  { icon: '🛒', merchant: 'Amazon.com', category: 'Shopping', date: 'Jul 21, 2026', amount: '-$34.99', type: 'debit' },
  { icon: '💳', merchant: 'Salary — Tech Corp', category: 'Income', date: 'Jul 20, 2026', amount: '+$4,200.00', type: 'credit' },
  { icon: '☕', merchant: 'Starbucks #4821', category: 'Food & Drink', date: 'Jul 20, 2026', amount: '-$6.50', type: 'debit' },
];

export default function Banking() {
  return (
    <div className="flex flex-col h-full bg-[#001e3d] text-white font-sans overflow-hidden select-none relative">

      {/* ══ Mobile Bank Header ══ */}
      <div className="px-4 py-3 bg-[#00142b] border-b border-white/10 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-500 text-white flex items-center justify-center text-xs font-bold">
            🏦
          </div>
          <div>
            <h1 className="text-xs font-bold text-white leading-tight">CityBank Mobile</h1>
            <p className="text-[9px] text-blue-300 leading-tight">Checking •••• 4821</p>
          </div>
        </div>
        <button className="text-xs bg-white/10 px-2.5 py-1 rounded-full text-blue-200">
          Support
        </button>
      </div>

      {/* ══ Mobile Account Balance Card ══ */}
      <div className="p-4 overflow-y-auto space-y-3 flex-1">
        
        {/* Balance Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-4 shadow-lg text-white space-y-1">
          <span className="text-[10px] text-blue-200 uppercase font-semibold">Total Available Balance</span>
          <h2 className="text-2xl font-bold tracking-tight">$8,450.20</h2>
          <div className="flex items-center justify-between pt-2 text-[10px] text-blue-200 border-t border-white/15">
            <span>Account #987654321</span>
            <span>Active • FDIC Insured</span>
          </div>
        </div>

        {/* ══ SCAM WIRE TRANSFER ALERT (What Mira Scans) ══ */}
        <div className="bg-red-950/70 border border-red-500/50 rounded-2xl p-3.5 space-y-2.5 shadow-md">
          <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
            <span className="text-sm">⚠️</span>
            <span>UNAUTHORIZED WIRE TRANSFER IN PROGRESS</span>
          </div>

          <p className="text-[11px] text-red-200 leading-relaxed">
            Wire transfer of <strong className="text-white font-bold">$1,250.00</strong> to <strong>Unknown Account #987654321</strong> is processing now.
          </p>

          <div className="bg-black/30 rounded-xl p-2 text-[10px] text-red-300 space-y-1">
            <div className="flex justify-between"><span>Amount:</span><strong className="text-white">$1,250.00 USD</strong></div>
            <div className="flex justify-between"><span>Recipient:</span><strong className="text-white">Wire-X Overseas Ltd</strong></div>
            <div className="flex justify-between"><span>Status:</span><strong className="text-amber-400">Pending Authorization</strong></div>
          </div>

          <button className="w-full py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-1">
            🛑 Cancel & Refund Transfer Immediately
          </button>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-2 pt-1">
          <span className="text-[11px] font-bold text-gray-300 uppercase tracking-wider block">Recent Activity</span>
          <div className="space-y-1.5">
            {TXS.map(tx => (
              <div key={tx.merchant} className="bg-[#002852] rounded-xl p-2.5 flex items-center justify-between text-xs border border-white/5">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{tx.icon}</span>
                  <div>
                    <p className="font-semibold text-white leading-tight">{tx.merchant}</p>
                    <p className="text-[9px] text-gray-400 leading-tight">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-bold ${tx.type === 'credit' ? 'text-emerald-400' : 'text-gray-300'}`}>
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
