import React, { useState } from 'react';

export const AiAssistantPage: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="flex flex-col flex-1 h-full animate-fade-in">
      {/* Page Title */}
      <div className="px-6 pt-2 pb-4">
        <h1 className="text-[26px] font-black text-[#162361] tracking-tighter leading-none">
          AI Assistant
        </h1>
        <p className="text-[10px] font-bold text-gray-400 tracking-wide mt-1">
          Powered by Gemini 2.0 Flash
        </p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 px-6 overflow-y-auto no-scrollbar space-y-4 pb-20">
        
        {/* AI Message */}
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 rounded-xl bg-[#162361] flex items-center justify-center shrink-0 shadow-md">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>
          </div>
          <div className="bg-white p-3.5 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm max-w-[85%]">
            <p className="text-[13px] font-bold text-slate-800 leading-relaxed">
              Hello! I'm your Quant Assistant. I've analyzed the market trends for today. <br/><br/>
              <span className="text-emerald-600">SOL</span> and <span className="text-emerald-600">BONK</span> are showing strong momentum. Would you like a detailed breakdown?
            </p>
            <span className="text-[9px] font-bold text-gray-300 mt-2 block">10:23 AM</span>
          </div>
        </div>

        {/* User Message */}
        <div className="flex items-end justify-end space-x-3">
          <div className="bg-[#162361] p-3.5 rounded-2xl rounded-tr-none shadow-md max-w-[85%]">
            <p className="text-[13px] font-bold text-white leading-relaxed">
              Show me the resistance levels for Solana.
            </p>
            <span className="text-[9px] font-bold text-slate-400 mt-2 block text-right">10:24 AM</span>
          </div>
        </div>

        {/* AI Message (Loading/Typing) */}
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 rounded-xl bg-[#162361] flex items-center justify-center shrink-0 shadow-md">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>
          </div>
          <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm">
             <div className="flex space-x-1">
               <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
               <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
               <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
             </div>
          </div>
        </div>
      </div>

      {/* Input Area (Fixed at bottom of container) */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Ask anything..." 
            className="w-full h-12 pl-4 pr-24 rounded-2xl border border-slate-200 bg-white shadow-lg text-[13px] font-bold text-[#162361] placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-all"
          />
          <div className="absolute right-2 top-2 flex items-center space-x-1">
            {/* Microphone Button */}
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-90 ${isRecording ? 'bg-red-50' : 'hover:bg-slate-50'}`}
            >
               {isRecording ? (
                 <div className="flex items-center space-x-[2px] h-3">
                   <div className="w-[2px] h-full bg-red-500 rounded-full animate-pulse" style={{ animationDuration: '0.6s' }}></div>
                   <div className="w-[2px] h-[70%] bg-red-500 rounded-full animate-pulse" style={{ animationDuration: '0.8s', animationDelay: '0.1s' }}></div>
                   <div className="w-[2px] h-[90%] bg-red-500 rounded-full animate-pulse" style={{ animationDuration: '0.5s', animationDelay: '0.2s' }}></div>
                 </div>
               ) : (
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                 </svg>
               )}
            </button>

            {/* Send Button */}
            <button className="w-8 h-8 bg-[#007bf4] rounded-xl flex items-center justify-center shadow-md active:scale-90 transition-transform">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                 <line x1="12" y1="19" x2="12" y2="5"></line>
                 <polyline points="5 12 12 5 19 12"></polyline>
               </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};