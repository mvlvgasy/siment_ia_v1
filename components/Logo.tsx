import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Icon */}
      <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-lg transform rotate-[-15deg] flex items-center justify-center bg-gradient-to-r from-brand-indigo via-brand-midViolet to-brand-teal">
        <div className="bg-white rounded-lg w-6 h-5 relative flex items-center justify-center gap-[2px]">
          <div className="w-1 h-1 rounded-full bg-brand-midViolet"></div>
          <div className="w-1 h-1 rounded-full bg-brand-midViolet"></div>
          <div className="w-1 h-1 rounded-full bg-brand-midViolet"></div>
          {/* Tail of the bubble */}
          <div className="absolute -bottom-1 left-1 w-2 h-2 bg-white rotate-45"></div>
        </div>
      </div>
      
      {/* Text */}
      <div className="font-display font-bold text-2xl tracking-tight">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-midViolet to-brand-teal">
          Siment
        </span>
        <span className="text-brand-gray dark:text-white transition-colors">.ai</span>
      </div>
    </div>
  );
};