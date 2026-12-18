import React from 'react';

export function CampaignArtwork({
  campaign,
  aspectClass,
  priority = false,
  showPosterCopy = true,
  className = '',
}) {
  const ratio = aspectClass || campaign.aspectClass || 'aspect-[4/5]';
  const kicker = campaign.posterCopy?.kicker || `${campaign.industry} · DEMO`;
  const headline = campaign.posterCopy?.headline || campaign.concept;
  const subline = campaign.posterCopy?.subline;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[10px] bg-[#171717] border border-[#D9D3C8]/30 ${ratio} ${className}`}
    >
      <img
        src={campaign.image}
        alt={campaign.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className="w-full h-full object-cover campaign-zoom-media"
      />
      <div className="editorial-poster-scrim absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Top Editorial Stamp */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
        <span className="font-mono-data text-[10px] sm:text-[11px] uppercase tracking-[0.09em] px-2.5 py-1 rounded-[4px] bg-[#171717]/80 text-[#F7F4ED] backdrop-blur-xs">
          {campaign.brand}
        </span>
        {campaign.formatTag && (
          <span className="hidden sm:inline-block font-mono-data text-[10px] uppercase tracking-[0.08em] px-2 py-1 rounded-[4px] bg-[#F7F4ED]/90 text-[#171717]">
            {campaign.formatTag}
          </span>
        )}
      </div>

      {/* Bottom Art-Directed Campaign Headline */}
      {showPosterCopy && (
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-[#F7F4ED]">
          <p className="font-mono-data text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#FFE5DB] mb-1">
            {kicker}
          </p>
          <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold leading-[1.08] tracking-[-0.02em]">
            {headline}
          </p>
          {subline && (
            <p className="mt-1.5 text-xs sm:text-sm text-[#EAE4D8]/90 line-clamp-2 max-w-md">
              {subline}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
