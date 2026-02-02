import React from 'react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="flex flex-col flex-1 h-full animate-fade-in">
      <div className="px-6 pt-2 pb-6">
        <h1 className="text-[26px] font-black text-[#162361] tracking-tighter leading-none">
          Settings
        </h1>
      </div>

      <div className="flex-1 px-4 overflow-y-auto no-scrollbar pb-10">
        
        {/* Account Section */}
        <SectionTitle title="Account" />
        <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden mb-6">
           <SettingItem label="Profile Information" value="Verified" />
           <SettingItem label="Notifications" value="On" />
           <SettingItem label="Currency" value="USD" isLast />
        </div>

        {/* Security Section */}
        <SectionTitle title="Security" />
        <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden mb-6">
           <SettingItem label="Face ID" hasToggle />
           <SettingItem label="Two-Factor Auth" value="Enabled" isLast />
        </div>

        {/* App Section */}
        <SectionTitle title="Appearance" />
        <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden mb-6">
           <SettingItem label="Dark Mode" hasToggle />
           <SettingItem label="Haptic Feedback" hasToggle isLast />
        </div>
        
        <div className="px-4 py-2">
           <button className="w-full py-4 rounded-2xl bg-slate-100 text-[#162361] text-[13px] font-black hover:bg-slate-200 transition-colors">
             Log Out
           </button>
           <p className="text-center text-[9px] font-bold text-gray-300 mt-4 uppercase tracking-widest">Version 2.4.0</p>
        </div>

      </div>
    </div>
  );
};

const SectionTitle: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 pl-4">{title}</h3>
);

const SettingItem: React.FC<{ label: string; value?: string; isLast?: boolean; hasToggle?: boolean }> = ({ label, value, isLast, hasToggle }) => {
  return (
    <div className={`flex items-center justify-between p-5 ${!isLast ? 'border-b border-gray-50' : ''} active:bg-gray-50 transition-colors cursor-pointer`}>
      <span className="text-[14px] font-bold text-[#162361]">{label}</span>
      <div className="flex items-center">
        {value && <span className="text-[12px] font-bold text-gray-400 mr-2">{value}</span>}
        
        {hasToggle ? (
          <div className={`w-10 h-6 rounded-full p-1 transition-colors ${label === 'Haptic Feedback' ? 'bg-green-500' : 'bg-gray-200'}`}>
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${label === 'Haptic Feedback' ? 'translate-x-4' : ''}`}></div>
          </div>
        ) : (
          <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L5 5L1 9" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
    </div>
  );
};