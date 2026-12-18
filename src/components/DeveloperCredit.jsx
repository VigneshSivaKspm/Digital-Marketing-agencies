import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function DeveloperCredit() {
  const { prefix, brand, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="border-t border-white/10 pt-5 pb-6 px-4 bg-[#101010]">
      <p className="text-center text-[13px] sm:text-[14px] tracking-[0.01em] whitespace-nowrap">
        <span className="text-[#CFC9BE] font-normal">{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link inline-block font-display font-bold"
        >
          <span className="legendary-one-brand">{brand}</span>
        </a>
      </p>
    </div>
  );
}
