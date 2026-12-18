import React from 'react';
import { Globe, Target, Search, Mail, Monitor } from 'lucide-react';
import { PLATFORM_CATEGORIES } from '../data/platforms';
import { SectionHeading } from '../components/SectionHeading';

const CATEGORY_ICONS = {
  'social-media': Globe,
  'paid-advertising': Target,
  search: Search,
  'direct-communication': Mail,
  'creative-experiences': Monitor,
};

export function MarketingChannels() {
  return (
    <section
      id="channels"
      className="bg-[#EAE4D8] text-[#171717] agency-section-pad border-y border-[#D9D3C8] scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Marketing Channels & Platforms"
            title="Meet Your Audience Where They Are."
            description="An illustrative channel map covering owned digital destinations, organic discovery and paid media touchpoints — representing service capabilities only."
            theme="light"
          />
          <p className="font-mono-data text-xs text-[#66645F] max-w-sm">
            No official platform partner status, certifications or live API integrations are
            claimed or connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PLATFORM_CATEGORIES.map((cat, idx) => {
            const IconComp = CATEGORY_ICONS[cat.id] || Globe;
            return (
              <div
                key={cat.id}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="bg-white rounded-[10px] border border-[#D9D3C8] p-5 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-[6px] bg-[#F7F4ED] border border-[#D9D3C8] flex items-center justify-center text-[#C52B20]">
                    <IconComp className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#171717]">{cat.title}</h3>
                    <p className="font-mono-data text-[11px] text-[#66645F]">{cat.subtitle}</p>
                  </div>
                  <ul className="space-y-2 pt-2 border-t border-[#D9D3C8]">
                    {cat.channels.map((ch) => (
                      <li key={ch} className="text-sm font-medium text-[#242424]">
                        {ch}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="font-mono-data text-[11px] text-[#66645F] pt-3 border-t border-[#D9D3C8]">
                  {cat.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
