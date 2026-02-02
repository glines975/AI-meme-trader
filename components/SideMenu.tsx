import React, { useEffect, useState } from 'react';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: 'market' | 'ai' | 'orders' | 'settings' | 'home') => void;
}

export const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleNavClick = (view: 'market' | 'ai' | 'orders' | 'settings' | 'home') => {
    onNavigate(view);
  };

  if (!isVisible && !isOpen) return null;

  return (
    // The container is absolute 0,0 relative to the sticky header wrapper in App.tsx
    // But we need the BACKDROP to be fixed to the screen.
    <div className="absolute top-0 left-0 w-full h-0 z-50">
      
      {/* Backdrop - Fixed to viewport */}
      <div 
        className={`fixed inset-0 bg-[#162361]/40 backdrop-blur-[2px] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      ></div>

      {/* Dropdown Menu - Positioned absolute relative to the Sticky Header */}
      {/* Top offset: Header is ~80px (16+48+16). We place it at 72px to slightly overlap or sit tight.
          Right: 24px (px-6) to align with button right edge. 
      */}
      <div 
        className={`absolute top-[72px] right-6 w-[280px] bg-white rounded-[28px] shadow-2xl flex flex-col origin-top-right transition-all duration-300 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 -translate-y-6'}`}
      >
        {/* Header inside Menu (Menu Label + Close Button) */}
        <div className="flex justify-between items-center px-6 pt-5 pb-2">
          <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Menu</span>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors active:scale-90"
          >
            <svg width="10" height="10" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.5 3.5L10.5 10.5M3.5 10.5L10.5 3.5" stroke="#162361" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col px-5 pb-6">
           {/* Navigation */}
           <div className="flex flex-col space-y-4 mt-2">
             <MenuItem icon="home" label="Home" onClick={() => handleNavClick('home')} />
             <MenuItem icon="ai" label="AI Assistant" onClick={() => handleNavClick('ai')} />
             <MenuItem icon="orders" label="Orders" onClick={() => handleNavClick('orders')} />
             <MenuItem icon="settings" label="Settings" onClick={() => handleNavClick('settings')} />
           </div>

           {/* Dashed Divider */}
           <div className="my-6 border-t border-dashed border-gray-200"></div>

           {/* Connect Wallet Section */}
           <div className="flex flex-col">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 pl-1">Connect Wallet</h3>
              <div className="space-y-3">
                 <WalletButton 
                    name="Phantom" 
                    bgColor="#F4F1FF" 
                    borderColor="rgba(171, 159, 242, 0.2)"
                    iconColor="#AB9FF2"
                    icon="ghost" 
                 />
                 <WalletButton 
                    name="MetaMask" 
                    bgColor="#FFF5EB" 
                    borderColor="rgba(246, 133, 27, 0.2)"
                    iconColor="#F6851B"
                    icon="fox" 
                 />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const MenuItem: React.FC<{ icon: string; label: string; onClick: () => void }> = ({ icon, label, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="flex items-center space-x-4 w-full p-1 rounded-xl group active:opacity-60 transition-opacity"
    >
       <div className="w-10 h-10 rounded-[14px] bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#162361] group-hover:text-black group-hover:border-gray-300 transition-all">
          {renderIcon(icon)}
       </div>
       <span className="text-[14px] font-extrabold text-[#162361] tracking-tight">{label}</span>
    </button>
  );
};

const WalletButton: React.FC<{ name: string; bgColor: string; borderColor: string; iconColor: string; icon: 'ghost' | 'fox' }> = ({ name, bgColor, borderColor, iconColor, icon }) => {
  return (
    <button 
      className="w-full flex items-center justify-between p-3.5 rounded-[20px] border transition-transform active:scale-[0.97]"
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
    >
       <div className="flex items-center space-x-4">
          <div 
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-sm text-white"
            style={{ backgroundColor: iconColor }}
          >
             {icon === 'ghost' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path d="M12 2C8.5 2 5.5 4.5 5.5 8V18C5.5 19.5 7 21 9 21H15C17 21 18.5 19.5 18.5 18V8C18.5 4.5 15.5 2 12 2Z" fill="white"/>
                   <circle cx="9" cy="10" r="1.5" fill={iconColor}/>
                   <circle cx="15" cy="10" r="1.5" fill={iconColor}/>
                </svg>
             ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path d="M21 8L18 17H6L3 8L12 2L21 8Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
             )}
          </div>
          <span className="text-[13px] font-bold text-[#162361]">{name}</span>
       </div>
       <div className="w-1.5 h-1.5 rounded-full bg-gray-300/80 mr-1"></div>
    </button>
  );
};

const renderIcon = (type: string) => {
  switch (type) {
    case 'ai':
       return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>;
    case 'orders':
       return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>;
    case 'settings':
       return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
    case 'home':
       return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
    default: return null;
  }
};