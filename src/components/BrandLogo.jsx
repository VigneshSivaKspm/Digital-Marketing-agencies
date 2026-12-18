import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export function BrandLogo({
  theme = 'light',
  size = 'header',
  showTagline = false,
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.logo.localSrc);

  const heightClasses = {
    header: 'h-[34px] md:h-[44px]',
    mobileMenu: 'h-[36px]',
    footer: 'h-[44px]',
    contact: 'h-[44px]',
  };

  const textColor = theme === 'dark' ? 'text-[#F7F4ED]' : 'text-[#171717]';
  const subColor = theme === 'dark' ? 'text-[#A8A39B]' : 'text-[#66645F]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={imgSrc}
        onError={() => {
          if (imgSrc !== BRAND_CONFIG.logo.officialUrl) {
            setImgSrc(BRAND_CONFIG.logo.officialUrl);
          }
        }}
        alt={BRAND_CONFIG.logo.alt}
        width="44"
        height="44"
        className={`${heightClasses[size] || heightClasses.header} w-auto shrink-0 object-contain`}
        decoding="async"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg md:text-xl font-bold tracking-[-0.02em] ${textColor}`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showTagline && (
          <span className={`font-mono-data text-[11px] tracking-[0.04em] mt-1 ${subColor}`}>
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
