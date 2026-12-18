import React from 'react';

export function PhoneMockup({ children, headerTitle = 'STUDIO FEED · DEMO', className = '' }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[330px] rounded-[28px] bg-[#171717] p-3 shadow-2xl border border-[#242424]/20 ${className}`}
    >
      {/* Subtle Top Speaker Bar */}
      <div className="flex items-center justify-between px-4 pt-1 pb-2.5 text-[#A8A39B]">
        <span className="font-mono-data text-[10px] tracking-[0.08em]">09:41</span>
        <div className="w-14 h-1.5 rounded-full bg-[#2E2E2E]" aria-hidden="true" />
        <span className="font-mono-data text-[10px] tracking-[0.06em]">DEMO</span>
      </div>

      {/* Screen Container */}
      <div className="rounded-[20px] bg-[#F7F4ED] text-[#171717] overflow-hidden border border-white/10">
        <div className="px-4 py-2.5 border-b border-[#D9D3C8] flex items-center justify-between bg-white">
          <span className="font-display text-xs font-bold tracking-tight text-[#171717]">
            {headerTitle}
          </span>
          <span className="font-mono-data text-[10px] text-[#C52B20]">ORIGINAL CONCEPT</span>
        </div>
        {children}
      </div>
    </div>
  );
}
