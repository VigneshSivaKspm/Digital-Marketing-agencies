import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export function AccessibleModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-3xl',
}) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto bg-[#F7F4ED] text-[#242424] rounded-[12px] border border-[#D9D3C8] shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#F7F4ED]/95 backdrop-blur-xs px-6 py-5 border-b border-[#D9D3C8]">
          <div>
            {subtitle && (
              <p className="font-mono-data text-[12px] uppercase tracking-[0.1em] text-[#C52B20] mb-1">
                {subtitle}
              </p>
            )}
            <h3 id="modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#171717]">
              {title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[#D9D3C8] bg-white text-[#171717] hover:bg-[#171717] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3F32] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
