import React from 'react';

interface HeaderProps {
  onMenuOpen?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuOpen }) => {
  return (
    <div className="flex justify-between items-center px-6 py-4 bg-slate-50">
      <div className="flex items-center space-x-3">
        {/* Logo - Live Quant Activity Chart */}
        <div className="flex items-center justify-center w-10 h-10">
          <svg
            width="38"
            height="38"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Column 1 (Left) - Stable Asset */}
            {/* Base: Navy */}
            <rect x="4" y="15" width="4" height="4" rx="1.5" fill="#162361" />
            {/* Top: Blue */}
            <rect 
              className="animate-pulse-slow" 
              x="4" y="10" width="4" height="4" rx="1.5" fill="#007bf4" 
            />

            {/* Column 2 (Middle) - Growth Asset */}
            {/* Base: Navy */}
            <rect x="10" y="15" width="4" height="4" rx="1.5" fill="#162361" />
            {/* Mid: Blue */}
            <rect x="10" y="10" width="4" height="4" rx="1.5" fill="#007bf4" />
            {/* Top: Cyan */}
            <rect 
              className="animate-pulse-medium"
              x="10" y="5" width="4" height="4" rx="1.5" fill="#19e7eb" 
            />

            {/* Column 3 (Right) - High Volatility/Frequency Asset */}
            {/* Base: Navy */}
            <rect x="16" y="15" width="4" height="4" rx="1.5" fill="#162361" />
            {/* Low-Mid: Navy */}
            <rect x="16" y="10" width="4" height="4" rx="1.5" fill="#162361" />
            {/* High-Mid: Blue */}
            <rect 
              className="animate-pulse-medium" 
              x="16" y="5" width="4" height="4" rx="1.5" fill="#007bf4" 
            />
            {/* Top: Cyan */}
            <rect 
              className="animate-pulse-fast" 
              x="16" y="0" width="4" height="4" rx="1.5" 
              fill="#19e7eb" 
            />
          </svg>
        </div>
        {/* Branding - Updated to 'AI NLP Trading' (English version of AI自然语言交易) */}
        <span className="text-[19px] font-black tracking-tighter text-[#162361] whitespace-nowrap">AI NLP Trading</span>
      </div>

      {/* Standard Hamburger Menu Button - No Background */}
      <button 
        onClick={onMenuOpen}
        className="w-11 h-11 flex flex-col justify-center items-center space-y-[4.5px] active:scale-90 transition-all active:opacity-60"
      >
         <div className="w-5 h-[2px] bg-[#162361] rounded-full"></div>
         <div className="w-5 h-[2px] bg-[#162361] rounded-full"></div>
         <div className="w-5 h-[2px] bg-[#162361] rounded-full"></div>
      </button>
    </div>
  );
};