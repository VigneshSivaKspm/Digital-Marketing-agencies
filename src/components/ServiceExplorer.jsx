import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { SERVICES } from '../data/services';
import { Button } from './Button';
import { PhoneMockup } from './PhoneMockup';
import { SocialFeedPreview } from './SocialFeedPreview';
import urbanCoffeeImg from '../assets/campaigns/urban-coffee.jpg';
import modeAvenueImg from '../assets/campaigns/mode-avenue.jpg';
import pureFormImg from '../assets/campaigns/pureform-product.jpg';
import localTnStoreImg from '../assets/industries/local-tn-store.jpg';
import elevateSpacesImg from '../assets/campaigns/elevate-spaces.jpg';

function ServiceVisual({ service }) {
  switch (service.visualType) {
    case 'smartphone-feed':
      return (
        <div className="py-2">
          <PhoneMockup headerTitle="SOCIAL STUDIO · DEMO">
            <SocialFeedPreview />
          </PhoneMockup>
        </div>
      );

    case 'ad-performance':
      return (
        <div className="space-y-4">
          <div className="relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717]">
            <img
              src={modeAvenueImg}
              alt="Sample paid advertising creative composition for Mode Avenue"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="font-mono-data text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[4px] bg-[#EF3F32]">
                SAMPLE AD CREATIVE
              </span>
              <p className="font-display text-xl font-bold mt-2">Wear Your Own Story.</p>
            </div>
          </div>
          <div className="bg-white rounded-[10px] border border-[#D9D3C8] p-4">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#C52B20] mb-3">
              Sample Performance Summary (Fictional Dataset)
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-[6px] bg-[#F7F4ED]">
                <p className="font-mono-data text-base font-semibold text-[#171717]">2.00%</p>
                <p className="text-[11px] text-[#66645F]">Link CTR</p>
              </div>
              <div className="p-2.5 rounded-[6px] bg-[#F7F4ED]">
                <p className="font-mono-data text-base font-semibold text-[#171717]">₹5.00</p>
                <p className="text-[11px] text-[#66645F]">Cost / Click</p>
              </div>
              <div className="p-2.5 rounded-[6px] bg-[#F7F4ED]">
                <p className="font-mono-data text-base font-semibold text-[#171717]">₹100</p>
                <p className="text-[11px] text-[#66645F]">Demo CPL</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'seo-audit':
      return (
        <div className="bg-[#E8EEFF] rounded-[12px] border border-[#D9D3C8] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
              Fictional Search Visibility Overview
            </span>
            <span className="font-mono-data text-[11px] text-[#66645F]">Illustrative Only</span>
          </div>
          <div className="bg-white rounded-[8px] p-4 border border-[#D9D3C8] space-y-2.5">
            <p className="font-mono-data text-xs text-[#66645F]">Search Query Concept: &ldquo;Residential interior design&rdquo;</p>
            <p className="font-display text-base font-bold text-[#2455E6]">
              Studio Craft Interiors — Structured Architecture &amp; Kitchen Planning
            </p>
            <p className="text-xs text-[#242424]">
              Clear service structure, semantic H1-H3 headings, local service clarity and readable project descriptions.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-[8px] p-3 border border-[#D9D3C8]">
              <p className="font-mono-data text-[11px] text-[#66645F]">Site Structure</p>
              <p className="font-display font-bold text-[#171717] mt-1">Intent-Mapped</p>
            </div>
            <div className="bg-white rounded-[8px] p-3 border border-[#D9D3C8]">
              <p className="font-mono-data text-[11px] text-[#66645F]">Accessibility</p>
              <p className="font-display font-bold text-[#171717] mt-1">Semantic HTML</p>
            </div>
          </div>
        </div>
      );

    case 'brand-board':
      return (
        <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-[#D9D3C8] pb-3">
            <span className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
              Fictional Brand Strategy Board · Kora Atelier
            </span>
            <span className="font-mono-data text-[11px] text-[#66645F]">Identity System</span>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {[
              { hex: '#171717', name: 'Ink' },
              { hex: '#C52B20', name: 'Vermilion' },
              { hex: '#EAE4D8', name: 'Linen' },
              { hex: '#2455E6', name: 'Cobalt' },
            ].map((swatch) => (
              <div key={swatch.hex} className="space-y-1.5">
                <div
                  className="h-14 rounded-[6px] border border-black/10"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="font-mono-data text-[10px] text-[#242424]">{swatch.name}</p>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-[8px] bg-[#F7F4ED] border border-[#D9D3C8] space-y-1">
            <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#66645F]">
              Brand Voice Pillar
            </p>
            <p className="font-display text-lg font-bold text-[#171717]">
              Quiet confidence. Honest materials. Clear communication.
            </p>
          </div>
        </div>
      );

    case 'creative-mosaic':
      return (
        <div className="grid grid-cols-2 gap-3">
          {[
            { img: urbanCoffeeImg, label: 'Poster 01 · Coffee', aspect: 'aspect-[4/5]' },
            { img: pureFormImg, label: 'Poster 02 · Skincare', aspect: 'aspect-[4/5]' },
          ].map((tile) => (
            <div
              key={tile.label}
              className={`relative ${tile.aspect} rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717]`}
            >
              <img src={tile.img} alt={tile.label} loading="lazy" className="w-full h-full object-cover" />
              <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
              <span className="absolute bottom-3 left-3 font-mono-data text-[11px] text-white">
                {tile.label}
              </span>
            </div>
          ))}
        </div>
      );

    case 'video-frames':
      return (
        <div className="bg-[#171717] rounded-[12px] p-5 text-[#F7F4ED] space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#EF3F32]">
              Storyboard Sequence · 9:16 Reel Concept
            </span>
            <span className="font-mono-data text-[11px] text-[#A8A39B]">00:24 Demo</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {['01 Hook Frame', '02 Product Detail', '03 Brand End Card'].map((frame, i) => (
              <div
                key={frame}
                className="aspect-[9/14] rounded-[8px] overflow-hidden border border-white/15 relative bg-[#232323]"
              >
                <img
                  src={i === 1 ? pureFormImg : urbanCoffeeImg}
                  alt={frame}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80"
                />
                <span className="absolute bottom-2 left-2 right-2 font-mono-data text-[10px] bg-black/75 px-1.5 py-1 rounded-[4px] text-center">
                  {frame}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'editorial-board':
      return (
        <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 space-y-3.5">
          <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
            Editorial Content Board (Sample Headlines)
          </p>
          {[
            'Why Consistency Matters More Than Random Posting',
            'How Architectural Storytelling Shapes Buyer Confidence',
            'Five Questions Customers Ask Before Booking a Consultation',
          ].map((hl, idx) => (
            <div
              key={hl}
              className="p-3.5 rounded-[8px] bg-[#F7F4ED] border border-[#D9D3C8] flex items-baseline gap-3"
            >
              <span className="font-mono-data text-xs text-[#C52B20]">0{idx + 1}</span>
              <p className="font-display text-sm sm:text-base font-semibold text-[#171717]">{hl}</p>
            </div>
          ))}
        </div>
      );

    case 'journey-diagram':
      return (
        <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 space-y-3">
          <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
            Illustrative Enquiry Journey Flow
          </p>
          {[
            { stage: '01 Discover', desc: 'Targeted ad creative & helpful social content' },
            { stage: '02 Explore', desc: 'Dedicated landing page answering real questions' },
            { stage: '03 Enquire', desc: 'Clear, accessible enquiry touchpoint' },
          ].map((step) => (
            <div
              key={step.stage}
              className="p-3.5 rounded-[8px] bg-[#E8EEFF]/55 border border-[#2455E6]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
            >
              <span className="font-display font-bold text-sm text-[#171717]">{step.stage}</span>
              <span className="text-xs text-[#242424]">{step.desc}</span>
            </div>
          ))}
        </div>
      );

    case 'tamil-nadu-local':
      return (
        <div className="relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717]">
          <img
            src={localTnStoreImg}
            alt="Fictional Tamil Nadu heritage storefront and filter coffee boutique campaign visual"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="font-mono-data text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[4px] bg-[#C52B20]">
              TAMIL NADU LOCAL CONCEPT · DEMO
            </span>
            <p className="font-display text-xl font-bold mt-2">
              Kaveri Heritage Craft &amp; Coffee Bar
            </p>
            <p className="text-xs text-[#EAE4D8] mt-0.5">
              Bilingual social visibility, local search profile &amp; festival campaign artwork.
            </p>
          </div>
        </div>
      );

    case 'ecommerce-store':
      return (
        <div className="bg-white rounded-[12px] border border-[#D9D3C8] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#EAE4D8] border-b border-[#D9D3C8] flex items-center justify-between">
            <span className="font-mono-data text-[11px] text-[#242424]">
              pureform-storefront.demo
            </span>
            <span className="font-mono-data text-[10px] text-[#C52B20]">ILLUSTRATIVE SHOP UI</span>
          </div>
          <div className="p-4 grid grid-cols-2 gap-4 items-center">
            <img
              src={pureFormImg}
              alt="PureForm illustrative e-commerce product visual"
              loading="lazy"
              className="aspect-square w-full object-cover rounded-[8px] border border-[#D9D3C8]"
            />
            <div className="space-y-2">
              <p className="font-mono-data text-[10px] uppercase text-[#66645F]">Daily Collection</p>
              <p className="font-display font-bold text-base text-[#171717]">Botanical Duo Set</p>
              <p className="text-xs text-[#66645F]">
                Clean product detail hierarchy, catalogue ad sync concept &amp; clear shipping notes.
              </p>
              <span className="inline-block font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] bg-[#171717] text-white">
                Static Storefront Concept
              </span>
            </div>
          </div>
        </div>
      );

    case 'email-concept':
      return (
        <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 space-y-3">
          <div className="border-b border-[#D9D3C8] pb-3 flex items-center justify-between">
            <div>
              <p className="font-mono-data text-[10px] uppercase text-[#66645F]">
                Static Email Layout Concept
              </p>
              <p className="font-display font-bold text-sm text-[#171717]">
                Subject: Autumn Collection Lookbook — Inside the Craft
              </p>
            </div>
            <span className="font-mono-data text-[10px] px-2 py-1 rounded-[4px] bg-[#FFE5DB] text-[#C52B20]">
              Permission-Based
            </span>
          </div>
          <div className="rounded-[8px] bg-[#F7F4ED] p-4 space-y-2">
            <p className="font-display text-base font-bold text-[#171717]">
              Designed to Be Worn Every Season
            </p>
            <p className="text-xs text-[#66645F]">
              Clean single-column newsletter structure with clear editorial photography and polite unsubscribe clarity.
            </p>
          </div>
        </div>
      );

    case 'landing-presentation':
    default:
      return (
        <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#C52B20]">
              Desktop &amp; Mobile Conversion Concept
            </span>
            <span className="font-mono-data text-[10px] text-[#66645F]">Responsive Hierarchy</span>
          </div>
          <div className="grid grid-cols-12 gap-3 items-end">
            <div className="col-span-8 rounded-[8px] overflow-hidden border border-[#D9D3C8] bg-[#F7F4ED]">
              <img
                src={elevateSpacesImg}
                alt="Desktop landing page architectural visual"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-2.5">
                <p className="font-display text-xs font-bold text-[#171717]">
                  Clear Value Proposition + Single Primary CTA
                </p>
              </div>
            </div>
            <div className="col-span-4 rounded-[10px] overflow-hidden border-2 border-[#171717] bg-[#F7F4ED]">
              <img
                src={elevateSpacesImg}
                alt="Mobile landing page architectural visual"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="p-1.5 text-center bg-[#C52B20] text-white font-mono-data text-[9px]">
                Mobile CTA
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export function ServiceExplorer() {
  const [selectedId, setSelectedId] = useState(SERVICES[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(SERVICES[0].id);

  const activeService = SERVICES.find((s) => s.id === selectedId) || SERVICES[0];

  return (
    <div>
      {/* Desktop Numbered Editorial Service Explorer */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        <div
          role="tablist"
          aria-label="Digital marketing services"
          aria-orientation="vertical"
          className="lg:col-span-5 divide-y divide-[#D9D3C8] border-y border-[#D9D3C8]"
        >
          {SERVICES.map((service) => {
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(service.id)}
                className={`w-full text-left py-3.5 px-3 flex items-baseline justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] ${
                  isActive
                    ? 'bg-[#171717] text-[#F7F4ED] rounded-[6px] my-0.5'
                    : 'text-[#242424] hover:bg-[#EAE4D8]/70'
                }`}
              >
                <span className="flex items-baseline gap-3.5 min-w-0">
                  <span
                    className={`font-mono-data text-xs shrink-0 ${
                      isActive ? 'text-[#EF3F32]' : 'text-[#C52B20]'
                    }`}
                  >
                    {service.number}
                  </span>
                  <span className="font-display text-lg font-semibold truncate">
                    {service.title}
                  </span>
                </span>
                <span
                  className={`font-mono-data text-[11px] shrink-0 ${
                    isActive ? 'text-[#EAE4D8]' : 'text-[#66645F]'
                  }`}
                >
                  {isActive ? 'ACTIVE' : 'VIEW'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detail + Visual Presentation */}
        <div
          role="tabpanel"
          aria-label={activeService.title}
          className="lg:col-span-7 bg-[#EAE4D8]/55 border border-[#D9D3C8] rounded-[12px] p-8 space-y-6 sticky top-28"
        >
          <div className="space-y-3">
            <span className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#C52B20]">
              Service {activeService.number} · Static Demonstration
            </span>
            <h3 className="text-service-heading text-[#171717]">{activeService.title}</h3>
            <p className="text-[16px] text-[#242424] leading-relaxed">
              {activeService.description}
            </p>
            {activeService.note && (
              <p className="font-mono-data text-xs text-[#66645F] border-l-2 border-[#C52B20] pl-3">
                {activeService.note}
              </p>
            )}
          </div>

          <ServiceVisual service={activeService} />

          <div>
            <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#66645F] mb-3">
              Key Capabilities Showcased
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {activeService.capabilities.map((cap) => (
                <div key={cap} className="flex items-start gap-2 text-sm text-[#242424]">
                  <Check className="w-4 h-4 text-[#C52B20] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Button href={activeService.targetSection} variant="primary">
              {activeService.cta}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Accessible Accordion Explorer */}
      <div className="lg:hidden space-y-3">
        {SERVICES.map((service) => {
          const isOpen = mobileOpenId === service.id;
          return (
            <div
              key={service.id}
              className="rounded-[10px] border border-[#D9D3C8] bg-white overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpenId(isOpen ? null : service.id)}
                className="w-full min-h-[56px] px-4 py-3.5 flex items-center justify-between gap-3 text-left bg-white hover:bg-[#F7F4ED] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono-data text-xs text-[#C52B20]">{service.number}</span>
                  <span className="font-display text-lg font-bold text-[#171717]">
                    {service.title}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#66645F] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#C52B20]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-5 pt-2 border-t border-[#D9D3C8] bg-[#F7F4ED]/60 space-y-4">
                  <p className="text-sm text-[#242424] leading-relaxed">{service.description}</p>
                  {service.note && (
                    <p className="font-mono-data text-[11px] text-[#66645F] border-l-2 border-[#C52B20] pl-2.5">
                      {service.note}
                    </p>
                  )}
                  <ServiceVisual service={service} />
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-xs text-[#242424]">
                        <Check className="w-3.5 h-3.5 text-[#C52B20] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href={service.targetSection} variant="primary" className="w-full sm:w-auto">
                    {service.cta}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
