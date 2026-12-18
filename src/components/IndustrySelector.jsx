import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { Button } from './Button';

export function IndustrySelector() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((ind) => ind.id === selectedId) || INDUSTRIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: 10-Industry Accessible Selector List */}
      <div
        role="tablist"
        aria-label="Select business industry"
        className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
      >
        {INDUSTRIES.map((industry) => {
          const isActive = industry.id === current.id;
          return (
            <button
              key={industry.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setSelectedId(industry.id)}
              className={`min-h-[48px] px-4 py-3 rounded-[8px] border text-left flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] ${
                isActive
                  ? 'bg-[#171717] text-[#F7F4ED] border-[#171717] shadow-sm'
                  : 'bg-white text-[#242424] border-[#D9D3C8] hover:border-[#171717]'
              }`}
            >
              <span className="flex items-baseline gap-3 min-w-0">
                <span
                  className={`font-mono-data text-xs shrink-0 ${
                    isActive ? 'text-[#EF3F32]' : 'text-[#C52B20]'
                  }`}
                >
                  {industry.number}
                </span>
                <span className="font-display font-semibold text-sm sm:text-base truncate">
                  {industry.name}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Industry-Specific Campaign Artwork & Strategy */}
      <div
        role="tabpanel"
        aria-label={current.name}
        className="lg:col-span-7 bg-white border border-[#D9D3C8] rounded-[12px] overflow-hidden shadow-xs"
      >
        <div className="relative aspect-[16/10] bg-[#171717] overflow-hidden">
          <img
            src={current.image}
            alt={current.alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="font-mono-data text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-[4px] bg-[#EF3F32]">
              {current.campaignConcept}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="space-y-2.5">
            <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
              Industry {current.number} · {current.name}
            </p>
            <h3 className="text-service-heading text-[#171717]">{current.headline}</h3>
            <p className="text-[15px] sm:text-base text-[#66645F] leading-relaxed">
              {current.description}
            </p>
          </div>

          {current.integrityNote && (
            <p className="font-mono-data text-xs text-[#242424] bg-[#E8EEFF] border border-[#2455E6]/25 p-3 rounded-[6px]">
              {current.integrityNote}
            </p>
          )}

          <div>
            <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#66645F] mb-3">
              Illustrative Marketing Concepts
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {current.services.map((svc) => (
                <div key={svc} className="flex items-start gap-2 text-sm text-[#242424]">
                  <Check className="w-4 h-4 text-[#C52B20] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{svc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Button href="#contact" variant="primary">
              {current.cta}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
