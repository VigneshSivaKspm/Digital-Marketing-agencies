import React from 'react';
import { Check } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';
import { BRAND_CONFIG } from '../config/brand';

export function CampaignDetails({ campaign, onClose }) {
  if (!campaign) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(campaign)}
      onClose={onClose}
      title={`${campaign.brand} — ${campaign.concept}`}
      subtitle={`Fictional Campaign ${campaign.number} · ${campaign.industry}`}
    >
      <div className="space-y-6">
        <div className="overflow-hidden rounded-[10px] border border-[#D9D3C8] aspect-[16/9] bg-[#171717]">
          <img
            src={campaign.image}
            alt={campaign.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <DemoNotice text={BRAND_CONFIG.demoNotices.portfolio} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-[8px] border border-[#D9D3C8] space-y-2.5">
            <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
              Business Challenge
            </h4>
            <p className="text-[15px] text-[#242424] leading-relaxed">{campaign.challenge}</p>
            <div className="pt-3 flex items-center gap-2">
              <span className="font-mono-data text-[11px] text-[#66645F]">Concept Palette:</span>
              <div className="flex items-center gap-1.5">
                {campaign.palette.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="w-5 h-5 rounded-[4px] border border-black/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-[8px] border border-[#D9D3C8] space-y-2.5">
            <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
              Creative Direction
            </h4>
            <ul className="space-y-2">
              {campaign.direction.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#242424]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF3F32] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-[#EAE4D8]/60 p-5 rounded-[8px] border border-[#D9D3C8]">
          <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#171717] mb-3">
            Illustrative Deliverables
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {campaign.deliverables.map((del) => (
              <div key={del} className="flex items-center gap-2 text-sm text-[#242424]">
                <Check className="w-4 h-4 text-[#C52B20] shrink-0" aria-hidden="true" />
                <span>{del}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AccessibleModal>
  );
}
