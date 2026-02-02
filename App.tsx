import React, { useState, useEffect } from 'react';
import { StatusBar } from './components/StatusBar';
import { Header } from './components/Header';
import { AssetRow } from './components/AssetRow';
import { ASSETS, SIGNAL_ASSETS } from './constants';
import { SubscriptionModal } from './components/SubscriptionModal';
import { SideMenu } from './components/SideMenu';
import { Asset } from './types';
import { AiAssistantPage } from './components/AiAssistantPage';
import { OrdersPage } from './components/OrdersPage';
import { SettingsPage } from './components/SettingsPage';
import { UserHomePage } from './components/UserHomePage';
import { FloatingAssistant } from './components/FloatingAssistant';

type ViewState = 'market' | 'ai' | 'orders' | 'settings' | 'home';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('market');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Store assets in state to allow updates
  const [assets, setAssets] = useState<Asset[]>(ASSETS);

  // Simulate Data Update
  useEffect(() => {
    const timer = setInterval(() => {
      setAssets(prevAssets => {
        return prevAssets.map(asset => {
          if (Math.random() > 0.8) {
            const currentPrice = parseFloat(asset.price.replace('$', '').replace(',', ''));
            const movement = (Math.random() - 0.5) * 2;
            const newPrice = (currentPrice + movement).toFixed(4);
            
            const newChangeRaw = (Math.random() * 5);
            const newChange = `${newChangeRaw.toFixed(2)}%`;
            const newIsPositive = Math.random() > 0.4;

            return {
              ...asset,
              price: `$${newPrice}`,
              change: newChange,
              isPositive: newIsPositive
            };
          }
          return asset;
        });
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const visibleCount = isExpanded ? 20 : 15;
  const visibleAssets = assets.slice(0, visibleCount);

  const handleSubscribeClick = () => {
    if (!isSubscribed) {
      setShowModal(true);
    }
  };

  const handleConfirmSubscription = () => {
    setIsSubscribed(true);
    setShowModal(false);
  };

  const handleNavigation = (view: ViewState) => {
    setCurrentView(view);
    setIsMenuOpen(false);
  };

  return (
    <div className="h-[100dvh] bg-slate-50 flex justify-center font-sans antialiased relative overflow-hidden">
      
      <div className="w-full max-w-md bg-slate-50 h-full flex flex-col relative shadow-2xl overflow-hidden">
        <StatusBar />
        
        <div className="z-40 bg-slate-50 shrink-0">
          <div onClick={() => setCurrentView('market')}>
            <Header onMenuOpen={() => setIsMenuOpen(true)} />
          </div>
          <SideMenu 
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            onNavigate={handleNavigation}
          />
        </div>

        {currentView === 'market' && (
          <div className="flex flex-col flex-1 animate-fade-in overflow-y-auto no-scrollbar pb-10">
             {!isSubscribed && (
              <div className="px-6 mt-3 mb-8 shrink-0">
                <button 
                  onClick={handleSubscribeClick}
                  className="w-full flex flex-row items-center justify-between p-5 pl-6 rounded-[32px] border border-slate-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.04)] hover:border-slate-300 active:scale-[0.99] transition-all group overflow-hidden relative"
                >
                   {/* Left Text Content - Structured with English version of 订阅则时信号 */}
                   <div className="flex flex-col items-start z-10 flex-1 mr-4">
                      {/* Title Row */}
                      <div className="flex items-center space-x-2 mb-1.5 w-full">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] shrink-0"></div>
                        <span className="text-[17px] font-black tracking-tight text-[#162361] uppercase leading-none whitespace-nowrap">
                          Real-time Signal Subscription
                        </span>
                      </div>
                      {/* Subtitle - Forced alignment */}
                      <div className="w-full flex justify-between items-center text-[9px] font-black text-slate-400 uppercase opacity-60 leading-none tracking-normal">
                        <span>Subscribe</span>
                        <span>To</span>
                        <span>Get</span>
                        <span>More</span>
                        <span>Featured</span>
                        <span>Content</span>
                      </div>
                   </div>

                   {/* Right Side: 3D Triple Coin Stack with 360 Rotation */}
                   <div className="relative w-28 h-16 flex items-center justify-end shrink-0 perspective-[1000px]">
                      {/* Back Coin */}
                      <div className="absolute right-12 w-12 h-12 rounded-full bg-gradient-to-br from-blue-50 to-blue-200 border border-white/40 shadow-sm opacity-30 translate-x-1 rotate-y-[-35deg]"></div>

                      {/* Middle Coin */}
                      <div className="absolute right-6 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 border border-white/30 shadow-2xl z-10 flex items-center justify-center rotate-y-[-25deg]">
                         <div className="absolute top-2 left-3 w-1.5 h-1.5 bg-white/40 rounded-full blur-[1px]"></div>
                         <span className="text-xl font-black text-white/95 drop-shadow-lg select-none">M</span>
                      </div>

                      {/* Front Rotating Coin */}
                      <div className="absolute right-0 w-[64px] h-[64px] rounded-full bg-gradient-to-br from-white via-slate-50 to-slate-200 border border-white/70 shadow-2xl z-20 flex items-center justify-center overflow-hidden animate-spin-y">
                         <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent"></div>
                         <span className="text-[28px] font-black text-slate-300 select-none opacity-50 drop-shadow-sm">M</span>
                      </div>
                      
                      {/* Soft Shadow */}
                      <div className="absolute bottom-1 right-2 w-20 h-1.5 bg-black/5 blur-md rounded-full"></div>
                   </div>
                </button>
              </div>
            )}

            {/* Title Section: Hot Coins */}
            <div className="px-6 pt-2 pb-6 flex justify-between items-center shrink-0">
              <h1 className="text-[26px] font-black text-[#162361] tracking-tighter leading-none">
                Hot Coins
              </h1>
              <div className="flex items-center">
                <span className="text-[10px] font-bold text-[#007bf4] tracking-widest bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 uppercase">
                  15 SELECTED
                </span>
              </div>
            </div>

            {/* Hot Coins Container */}
            <div className="bg-white rounded-[36px] mx-2 px-6 pt-4 pb-6 shadow-sm flex flex-col z-0 mb-8">
              <div className="flex flex-col space-y-1">
                {visibleAssets.map((asset, index) => (
                  <AssetRow 
                    key={asset.rank} 
                    asset={asset} 
                    isLast={index === visibleAssets.length - 1} 
                  />
                ))}
              </div>

              {/* See More Toggle */}
              <div className="mt-8 flex justify-center">
                 <button 
                   onClick={() => setIsExpanded(!isExpanded)}
                   className="flex flex-col items-center space-y-2 group outline-none active:opacity-70 transition-opacity"
                 >
                    <span className="text-[9px] font-extrabold text-gray-300 group-hover:text-[#162361] transition-colors uppercase tracking-[0.15em]">
                      {isExpanded ? 'See Less' : 'See Full List'}
                    </span>
                    <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transition-all duration-300 group-hover:bg-gray-100 shadow-sm border border-transparent group-hover:border-gray-200 ${isExpanded ? 'rotate-180' : ''}`}>
                       <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                         <path d="M1 1L5 5L9 1" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#162361] transition-colors"/>
                       </svg>
                    </div>
                 </button>
              </div>
            </div>

            {/* Title Section: Stage 2 Signals */}
            <div className="px-6 pt-2 pb-6 flex justify-between items-center shrink-0">
              <h1 className="text-[26px] font-black text-[#162361] tracking-tighter leading-none">
                Stage 2 Signals
              </h1>
              <div className="flex items-center">
                <span className="text-[10px] font-bold text-[#007bf4] tracking-widest bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 uppercase">
                  15 SELECTED
                </span>
              </div>
            </div>

            {/* Signal Panel Container */}
            <div className="bg-white rounded-[36px] mx-2 px-6 pt-4 pb-10 shadow-sm flex flex-col z-0">
              <div className="flex flex-col space-y-1">
                {SIGNAL_ASSETS.map((asset, index) => (
                  <AssetRow 
                    key={`signal-${asset.rank}`} 
                    asset={asset} 
                    isLast={index === SIGNAL_ASSETS.length - 1} 
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {currentView === 'ai' && <AiAssistantPage />}
        {currentView === 'orders' && <OrdersPage />}
        {currentView === 'settings' && <SettingsPage />}
        {currentView === 'home' && <UserHomePage />}

        {currentView !== 'ai' && (
           <FloatingAssistant onClick={() => setCurrentView('ai')} />
        )}

      </div>

      <SubscriptionModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        onContinue={handleConfirmSubscription}
      />

    </div>
  );
};

export default App;