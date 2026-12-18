import React from 'react';
import { SEVEN_DAY_CONTENT_PLAN } from '../data/contentCalendar';

export function SocialFeedPreview() {
  const gridItems = SEVEN_DAY_CONTENT_PLAN.slice(0, 6);

  return (
    <div className="p-3.5 space-y-3.5 bg-[#F7F4ED]">
      {/* Brand Profile Header */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[#171717] text-[#F7F4ED] flex items-center justify-center font-display font-bold text-xs shrink-0">
          LEO
        </div>
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-[#171717] truncate">
            Sample Client Studio Grid
          </p>
          <p className="font-mono-data text-[10px] text-[#66645F] truncate">
            Coordinated Brand &amp; Product Feed (Demo)
          </p>
        </div>
      </div>

      {/* Story Highlights Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['Brand', 'Products', 'FAQ', 'Reels', 'Offers'].map((pill, idx) => (
          <div key={pill} className="flex flex-col items-center gap-1 shrink-0">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-mono-data text-[9px] font-semibold border ${
                idx === 0
                  ? 'bg-[#EF3F32] text-white border-[#EF3F32]'
                  : 'bg-white text-[#171717] border-[#D9D3C8]'
              }`}
            >
              {pill.slice(0, 3).toUpperCase()}
            </div>
            <span className="text-[9px] text-[#66645F]">{pill}</span>
          </div>
        ))}
      </div>

      {/* Coordinated 2x3 Editorial Feed Grid */}
      <div className="grid grid-cols-2 gap-2">
        {gridItems.map((item) => (
          <div
            key={item.day}
            className="group relative aspect-[4/5] rounded-[8px] overflow-hidden border border-[#D9D3C8] bg-[#171717]"
          >
            <img
              src={item.image}
              alt={`${item.brandExample} fictional social post concept`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
              <span className="font-mono-data text-[8px] uppercase tracking-[0.08em] text-[#FFE5DB] block">
                {item.shortDay} · {item.morning}
              </span>
              <p className="font-display text-[11px] font-bold leading-tight mt-0.5 line-clamp-2">
                {item.creativeTitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
