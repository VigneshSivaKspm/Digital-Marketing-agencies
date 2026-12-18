import React from 'react';

export function AttentionFrame({
  children,
  label,
  className = '',
  showMarks = true,
}) {
  return (
    <div className={`attention-frame ${className}`}>
      {showMarks && (
        <>
          <span className="attention-crop-mark attention-crop-tl" aria-hidden="true" />
          <span className="attention-crop-mark attention-crop-tr" aria-hidden="true" />
          <span className="attention-crop-mark attention-crop-bl" aria-hidden="true" />
          <span className="attention-crop-mark attention-crop-br" aria-hidden="true" />
        </>
      )}
      {label && (
        <div
          aria-hidden="true"
          className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#C52B20] mb-2 flex items-center gap-2"
        >
          <span className="inline-block w-3 h-[1.5px] bg-[#EF3F32]" />
          <span>{label}</span>
        </div>
      )}
      {children}
    </div>
  );
}
