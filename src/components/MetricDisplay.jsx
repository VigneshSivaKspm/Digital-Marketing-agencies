import React from 'react';

export function MetricDisplay({ label, value, note, theme = 'dark' }) {
  const containerClass =
    theme === 'dark'
      ? 'bg-[#232323] border-white/10 text-[#F7F4ED]'
      : 'bg-white border-[#D9D3C8] text-[#171717]';

  const labelClass = theme === 'dark' ? 'text-[#BDB8AF]' : 'text-[#66645F]';
  const noteClass = theme === 'dark' ? 'text-[#9E9990]' : 'text-[#66645F]';

  return (
    <div className={`p-4 sm:p-5 rounded-[10px] border ${containerClass}`}>
      <p className={`font-mono-data text-[11px] uppercase tracking-[0.08em] ${labelClass}`}>
        {label}
      </p>
      <p className="font-mono-data text-2xl sm:text-3xl font-semibold mt-2 tracking-tight">
        {value}
      </p>
      {note && <p className={`text-xs mt-1.5 ${noteClass}`}>{note}</p>}
    </div>
  );
}
