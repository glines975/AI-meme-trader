import React from 'react';

export const UserHomePage: React.FC = () => {
  return (
    <div className="flex flex-col flex-1 h-full animate-fade-in">
      <div className="px-6 pt-2 pb-6">
        <h1 className="text-[26px] font-black text-[#162361] tracking-tighter leading-none">
          My Portfolio
        </h1>
      </div>

      <div className="flex-1 px-4 overflow-y-auto no-scrollbar pb-10">
         
         {/* Profile Card */}
         <div className="bg-[#162361] text-white rounded-[32px] p-6 shadow-xl mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#007bf4] rounded-full blur-[40px] opacity-40 -mr-10 -mt-10"></div>
            
            <div className="flex items-center space-x-4 mb-6 relative z-10">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#007bf4] to-[#19e7eb] border-[3px] border-[#162361] flex items-center justify-center text-xl font-bold">
                JD
              </div>
              <div>
                <h2 className="text-[17px] font-black">John Doe</h2>
                <span className="text-[11px] font-medium text-blue-200">@johndoe_sol</span>
              </div>
            </div>

            <div className="relative z-10">
               <span className="text-[11px] font-bold text-blue-200 uppercase tracking-wider">Total Balance</span>
               <div className="text-[32px] font-black tracking-tight mt-1">$42,853.00</div>
               <div className="flex items-center space-x-1 mt-1 text-[#19e7eb]">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 9l8-8M9 9V1H1"/></svg>
                  <span className="text-[11px] font-bold">+12.5% today</span>
               </div>
            </div>
         </div>

         {/* Stats Grid */}
         <div className="grid grid-cols-2 gap-3 mb-6">
            <StatCard label="Win Rate" value="68%" color="text-[#162361]" />
            <StatCard label="Total Trades" value="1,240" color="text-[#162361]" />
            <StatCard label="Profit Factor" value="2.4" color="text-[#007bf4]" />
            <StatCard label="Avg. Hold" value="4h 12m" color="text-[#162361]" />
         </div>

         {/* Shortcuts */}
         <div className="space-y-3">
            <ShortcutButton icon="wallet" label="Wallet Details" />
            <ShortcutButton icon="share" label="Share PnL Card" />
         </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="bg-white p-4 rounded-[20px] border border-slate-100 shadow-sm flex flex-col justify-between h-24">
    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{label}</span>
    <span className={`text-[20px] font-black ${color}`}>{value}</span>
  </div>
);

const ShortcutButton: React.FC<{ icon: string; label: string }> = ({ icon, label }) => (
  <button className="w-full bg-white p-4 rounded-[20px] border border-slate-100 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all">
    <div className="flex items-center space-x-3">
       <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-[#162361] group-hover:bg-slate-100 transition-colors">
          {icon === 'wallet' ? (
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"/></svg>
          ) : (
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          )}
       </div>
       <span className="text-[13px] font-bold text-[#162361]">{label}</span>
    </div>
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1L5 5L1 9" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </button>
);