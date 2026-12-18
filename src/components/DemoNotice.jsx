import React from 'react';

export function DemoNotice({ text, theme = 'light', className = '' }) {
  const styles =
    theme === 'dark'
      ? 'bg-white/[0.04] border-white/15 text-[#CFC9BE]'
      : theme === 'red'
      ? 'bg-black/15 border-white/25 text-[#F7F4ED]'
      : 'bg-[#EAE4D8]/70 border-[#D9D3C8] text-[#57544F]';

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[6px] border text-[12px] md:text-[13px] font-mono-data leading-snug ${styles} ${className}`}
      role="note"
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-[#EF3F32] shrink-0"
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
