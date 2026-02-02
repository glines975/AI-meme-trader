import React, { useState, useEffect } from 'react';

export const StatusBar: React.FC = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    // Initial set
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    
    updateTime();

    // Update every second
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-between items-center px-6 py-3 text-[#162361] font-bold text-sm bg-slate-50 cursor-default">
      <span>{time || '--:--'}</span>
      <div className="flex items-center space-x-2">
        {/* Signal Bars */}
        <div className="flex items-end space-x-[2px] h-3">
          <div className="w-[3px] h-1 bg-gray-400"></div>
          <div className="w-[3px] h-2 bg-gray-400"></div>
          <div className="w-[3px] h-3 bg-[#007bf4]"></div>
          <div className="w-[3px] h-3 bg-[#007bf4]"></div>
        </div>
        {/* Battery */}
        <div className="relative w-5 h-3 border border-gray-400 rounded-[2px] flex items-center p-[1px]">
          <div className="h-full w-[60%] bg-green-500"></div>
        </div>
      </div>
    </div>
  );
};