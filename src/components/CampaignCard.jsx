import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CampaignArtwork } from './CampaignArtwork';

export function CampaignCard({ campaign, onInspect, variant = 'standard' }) {
  const aspectOverride =
    variant === 'featured'
      ? 'aspect-[16/10]'
      : variant === 'portrait'
      ? 'aspect-[4/5]'
      : variant === 'square'
      ? 'aspect-square'
      : 'aspect-[16/11]';

  return (
    <article
      className={`group flex flex-col justify-between bg-[#232323] border border-white/10 rounded-[12px] p-4 sm:p-5 transition-colors hover:border-[#EF3F32]/60 ${
        variant === 'featured' ? 'lg:col-span-12' : ''
      }`}
    >
      <div className={variant === 'featured' ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center' : 'space-y-4'}>
        <div className={variant === 'featured' ? 'lg:col-span-7' : ''}>
          <button
            type="button"
            onClick={() => onInspect(campaign)}
            className="campaign-card-trigger block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF3F32] rounded-[10px] cursor-pointer"
            aria-label={`Inspect ${campaign.brand} fictional campaign concept`}
          >
            <CampaignArtwork campaign={campaign} aspectClass={aspectOverride} />
          </button>
        </div>

        <div className={variant === 'featured' ? 'lg:col-span-5 flex flex-col justify-between h-full py-1' : 'space-y-3'}>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-data text-xs text-[#EF3F32] tracking-[0.08em]">
                CAMPAIGN {campaign.number} · {campaign.industry.toUpperCase()}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#F7F4ED] leading-tight">
              {campaign.brand}
            </h3>

            <p className="text-sm sm:text-[15px] text-[#CFC9BE] leading-relaxed">
              {campaign.challenge}
            </p>

            {campaign.integrityNote && (
              <p className="font-mono-data text-[11px] text-[#A8A39B] border-l-2 border-[#EF3F32]/70 pl-2.5">
                {campaign.integrityNote}
              </p>
            )}
          </div>

          <div className="pt-4 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {campaign.categories.slice(0, 2).map((cat) => (
                <span
                  key={cat}
                  className="font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] bg-white/[0.06] text-[#EAE4D8]"
                >
                  {cat}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onInspect(campaign)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-semibold text-[#F7F4ED] hover:text-[#EF3F32] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] rounded-[4px]"
            >
              <span>Inspect Concept</span>
              <ArrowUpRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
