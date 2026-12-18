import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function MobileNavigation({ isOpen, onClose, returnFocusRef }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (returnFocusRef?.current) {
        returnFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-editorial-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 bg-[#171717] text-[#F7F4ED] flex flex-col justify-between overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="border-b border-white/10">
        <div className="agency-container flex items-center justify-between h-[72px]">
          <BrandLogo size="mobileMenu" theme="dark" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-white/20 text-[#F7F4ED] hover:bg-[#EF3F32] hover:border-[#EF3F32] transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3F32] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accent Rule */}
      <div className="w-full h-[2px] bg-[#EF3F32]/70" aria-hidden="true" />

      {/* Oversized Editorial Navigation Links */}
      <nav aria-label="Mobile links" className="agency-container py-8 flex-1 flex flex-col justify-center">
        <ul className="space-y-3">
          {BRAND_CONFIG.navigation.map((item, idx) => (
            <li key={item.href} className="border-b border-white/10 pb-3">
              <a
                href={item.href}
                onClick={onClose}
                className="group flex items-baseline justify-between py-1.5 focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono-data text-xs text-[#EF3F32]">0{idx + 1}</span>
                  <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F4ED] group-hover:text-[#EF3F32] transition-colors">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-5 h-5 text-[#A8A39B] group-hover:text-[#EF3F32] arrow-nudge"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <a
            href="#contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[6px] bg-[#EF3F32] text-white font-semibold text-base hover:bg-[#C52B20] transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </nav>

      {/* Contact Placeholders */}
      <div className="border-t border-white/10 bg-[#101010]">
        <div className="agency-container py-6 space-y-1.5 text-sm text-[#BDB8AF]">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#EF3F32]">
            Demonstration Contact
          </p>
          <p>{BRAND_CONFIG.contact.address}</p>
          <p className="font-mono-data text-xs">
            {BRAND_CONFIG.contact.phone} · {BRAND_CONFIG.contact.email}
          </p>
        </div>
      </div>
    </div>
  );
}
