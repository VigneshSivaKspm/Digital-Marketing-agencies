import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import pureFormImg from '../assets/campaigns/pureform-product.jpg';

const BRAND_FRAMEWORK = [
  {
    step: '01',
    title: 'Understand',
    description:
      'Explore business identity, market context, audience requirements and communication objectives.',
  },
  {
    step: '02',
    title: 'Position',
    description: "Define the brand's intended market perspective and distinguishing message.",
  },
  {
    step: '03',
    title: 'Create',
    description: 'Develop visual identity, messaging direction and design concepts.',
  },
  {
    step: '04',
    title: 'Communicate',
    description: 'Apply the brand identity consistently across suitable digital channels.',
  },
  {
    step: '05',
    title: 'Evolve',
    description:
      'Explore ongoing brand development as customer needs and business objectives change.',
  },
];

export function BrandStrategy() {
  return (
    <section id="branding" className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20">
      <div className="agency-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Brand Strategy & Visual Identity Studio"
              title="A Brand Is More Than What People See. It's What They Remember."
              theme="light"
            />
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm sm:text-base text-[#66645F] leading-relaxed">
              Consistent branding helps audiences recognise and understand a business across its
              different communication channels. LEO Digital demonstrates how visual identity,
              messaging and marketing strategy can work together.
            </p>
            <Button href="#contact" variant="primary">
              Discover Brand Strategy
            </Button>
          </div>
        </div>

        {/* Fictional Portfolio Brand Presentation: Kora Atelier (Visually Distinct from LEO Digital) */}
        <div
          data-aos="fade-up"
          className="bg-white rounded-[14px] border border-[#D9D3C8] p-5 sm:p-8 lg:p-10 space-y-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9D3C8] pb-4">
            <div>
              <span className="font-mono-data text-[11px] uppercase tracking-[0.1em] text-[#C52B20]">
                Fictional Portfolio Brand Identity Presentation
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] mt-1">
                KORA ATELIER — Artisanal Botanical Living (Demo Brand)
              </h3>
            </div>
            <span className="font-mono-data text-xs px-3 py-1.5 rounded-[6px] bg-[#EAE4D8] text-[#242424]">
              Independent of LEO Digital Identity
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* Logo Mark Exploration + Colour System */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-[10px] bg-[#2D3B32] text-[#F4EFE6] p-6 space-y-4">
                <p className="font-mono-data text-[10px] uppercase tracking-[0.1em] text-[#C8B89A]">
                  Fictional Brand Logo Exploration
                </p>
                <div className="flex items-center gap-3.5 py-3">
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    aria-label="Fictional Kora Atelier botanical geometric mark"
                  >
                    <rect x="2" y="2" width="40" height="40" rx="20" stroke="#C8B89A" strokeWidth="1.5" />
                    <path d="M22 10C22 18 16 24 10 24C16 24 22 30 22 36C22 30 28 24 34 24C28 24 22 18 22 10Z" stroke="#F4EFE6" strokeWidth="1.5" />
                  </svg>
                  <div>
                    <p className="font-display text-xl tracking-[0.14em] font-semibold">KORA</p>
                    <p className="font-mono-data text-[10px] tracking-[0.2em] text-[#C8B89A]">
                      BOTANICAL ATELIER
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[10px] bg-[#F7F4ED] border border-[#D9D3C8] p-5 space-y-3">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#66645F]">
                  Fictional Brand Colour Palette
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { hex: '#2D3B32', label: 'Sage Ink' },
                    { hex: '#C8B89A', label: 'Oat Sand' },
                    { hex: '#B95B3D', label: 'Clay' },
                    { hex: '#F4EFE6', label: 'Linen' },
                  ].map((c) => (
                    <div key={c.hex} className="space-y-1">
                      <div
                        className="h-12 rounded-[6px] border border-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      <p className="font-mono-data text-[9px] text-[#242424]">{c.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Typography + Business Card Concept + Brand Voice */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-[10px] bg-[#F7F4ED] border border-[#D9D3C8] p-5 space-y-3">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#66645F]">
                  Business Card Stationery Concept
                </p>
                <div className="rounded-[8px] bg-[#2D3B32] text-[#F4EFE6] p-5 shadow-md space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm tracking-[0.14em] font-semibold">
                      KORA ATELIER
                    </span>
                    <span className="font-mono-data text-[9px] text-[#C8B89A]">DEMO CARD</span>
                  </div>
                  <div className="pt-4 border-t border-white/15">
                    <p className="text-xs font-medium">Sample Studio Contact</p>
                    <p className="font-mono-data text-[10px] text-[#C8B89A]">
                      studio@kora-demo.example
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[10px] bg-[#F7F4ED] border border-[#D9D3C8] p-5 space-y-2.5">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#66645F]">
                  Typography &amp; Brand Voice
                </p>
                <p className="font-display text-xl font-bold text-[#171717]">
                  &ldquo;Calm rituals shaped by honest botanical craft.&rdquo;
                </p>
                <p className="text-xs text-[#66645F] leading-relaxed">
                  Voice guidelines: Warm, unhurried, clear ingredient explanations — never noisy or
                  over-promised.
                </p>
              </div>
            </div>

            {/* Product Packaging & Website Visual Direction */}
            <div className="lg:col-span-4 space-y-5">
              <div className="relative rounded-[10px] overflow-hidden border border-[#D9D3C8] aspect-[4/3] bg-[#FFE5DB]">
                <img
                  src={pureFormImg}
                  alt="Fictional botanical product packaging and vessel aesthetic"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#FFE5DB]">
                    Packaging &amp; Social Art Direction
                  </p>
                  <p className="font-display text-base font-bold">
                    Tactile Matte Vessels &amp; Warm Daylight Framing
                  </p>
                </div>
              </div>

              <div className="rounded-[10px] bg-[#EAE4D8]/60 border border-[#D9D3C8] p-4 space-y-1.5">
                <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#C52B20]">
                  Website Visual Direction
                </p>
                <p className="text-xs text-[#242424] leading-relaxed">
                  Generous ivory whitespace, transparent refill notes and high-contrast editorial
                  product cards across desktop and mobile.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Step Brand Development Framework */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BRAND_FRAMEWORK.map((item, idx) => (
            <div
              key={item.step}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="p-5 rounded-[10px] bg-white border border-[#D9D3C8] space-y-2.5"
            >
              <span className="font-mono-data text-xs font-semibold text-[#C52B20]">
                {item.step}
              </span>
              <h3 className="font-display text-xl font-bold text-[#171717]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#66645F] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
