import React from 'react';
import { HERO_CAMPAIGN_MOSAIC } from '../data/campaigns';
import { BRAND_CONFIG } from '../config/brand';
import { Button } from '../components/Button';
import { AttentionFrame } from '../components/AttentionFrame';
import { DemoNotice } from '../components/DemoNotice';

export function Hero() {
  const [coffee, fashion, construction, travel, product] = HERO_CAMPAIGN_MOSAIC;

  return (
    <section
      id="top"
      className="relative bg-[#F7F4ED] text-[#171717] pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden"
    >
      <div className="agency-container">
        {/* Editorial Issue Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#D9D3C8]">
          <p className="font-mono-data text-xs uppercase tracking-[0.12em] text-[#C52B20] font-medium">
            IMPACT — THE ART AND SCIENCE OF ATTENTION
          </p>
          <p className="font-mono-data text-xs text-[#66645F]">
            {BRAND_CONFIG.businessName} · {BRAND_CONFIG.tagline}
          </p>
        </div>

        {/* Upper Magazine-Cover Headline Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-hero-headline text-[#171717] uppercase" data-aos="fade-up">
              DON&apos;T JUST
              <br />
              GET SEEN.
              <br />
              <span className="text-[#EF3F32] hero-highlight-reveal inline-block">
                GET REMEMBERED.
              </span>
            </h1>
          </div>

          <div
            className="lg:col-span-4 space-y-5 pb-1"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <p className="font-display text-xl sm:text-2xl font-bold text-[#171717] leading-snug">
              Strategy that connects. Creativity that stays.
            </p>
            <p className="text-[15px] sm:text-base text-[#66645F] leading-relaxed">
              LEO Digital brings together brand strategy, social media, performance advertising and
              creative content to demonstrate marketing experiences built around meaningful business
              objectives.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="#work" variant="primary">
                Explore Our Work
              </Button>
              <Button href="#services" variant="secondary">
                Discover Our Services
              </Button>
            </div>
          </div>
        </div>

        {/* Creative Director's Campaign Mood Board Mosaic */}
        <div className="mt-12 lg:mt-16 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <DemoNotice text={BRAND_CONFIG.demoNotices.heroArtworks} />
            <span className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#66645F]">
              05 Creative Directions · Static Concept Board
            </span>
          </div>

          {/* Mobile Simplified 3-Image Editorial Composition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
            {[coffee, fashion, product].map((item, idx) => (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className={`relative rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717] ${
                  idx === 2 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className="w-full h-full object-cover"
                />
                <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                <div className="absolute top-3 left-3">
                  <span className="font-mono-data text-[10px] uppercase px-2 py-1 rounded-[4px] bg-[#171717]/80 text-[#F7F4ED]">
                    {item.index} · {item.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display text-xl font-bold leading-tight">{item.headline}</p>
                  <p className="font-mono-data text-[10px] text-[#FFE5DB] mt-1">{item.brand}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 12-Column Creative Director Mosaic */}
          <AttentionFrame className="hidden lg:block pt-2">
            <div className="grid grid-cols-12 gap-5 items-stretch">
              {/* Campaign 01 — Coffee Brand (Poster) */}
              <div
                className="col-span-4 relative rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717] min-h-[420px] group"
                data-aos="fade-up"
                data-aos-delay="80"
              >
                <img
                  src={coffee.image}
                  alt={coffee.alt}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover campaign-zoom-media"
                />
                <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] bg-[#F7F4ED] text-[#171717]">
                    {coffee.index} · {coffee.category}
                  </span>
                  <span className="font-mono-data text-[10px] text-[#FFE5DB]">{coffee.formatLabel}</span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-mono-data text-[11px] text-[#FFE5DB] mb-1">{coffee.brand}</p>
                  <p className="font-display text-3xl font-bold leading-[1.08]">{coffee.headline}</p>
                </div>
              </div>

              {/* Middle Stack: Campaign 03 Construction Billboard + Campaign 05 Product + Metric Card */}
              <div className="col-span-5 flex flex-col gap-5">
                {/* Campaign 03 — Construction Billboard Concept */}
                <div
                  className="relative rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717] h-[230px] group"
                  data-aos="fade-up"
                  data-aos-delay="140"
                >
                  <img
                    src={construction.image}
                    alt={construction.alt}
                    loading="eager"
                    className="w-full h-full object-cover campaign-zoom-media"
                  />
                  <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono-data text-[10px] px-2 py-0.5 rounded-[4px] bg-[#2455E6] text-white">
                      {construction.index} · {construction.formatLabel}
                    </span>
                    <span className="font-mono-data text-[10px] text-[#EAE4D8]">{construction.brand}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-display text-2xl font-bold">{construction.headline}</p>
                  </div>
                </div>

                {/* Lower Pair: Product Ad + Restrained Campaign Performance Card */}
                <div className="grid grid-cols-12 gap-5 flex-1">
                  <div
                    className="col-span-7 relative rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#FFE5DB] group"
                    data-aos="fade-up"
                    data-aos-delay="180"
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="eager"
                      className="w-full h-full object-cover campaign-zoom-media"
                    />
                    <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="font-mono-data text-[10px] text-[#FFE5DB]">
                        {product.index} · {product.brand}
                      </span>
                      <p className="font-display text-xl font-bold leading-tight mt-0.5">
                        {product.headline}
                      </p>
                    </div>
                  </div>

                  {/* Restrained Campaign-Performance Card */}
                  <div
                    className="col-span-5 rounded-[10px] bg-[#171717] text-[#F7F4ED] p-4 flex flex-col justify-between border border-[#242424]"
                    data-aos="fade-up"
                    data-aos-delay="220"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#EF3F32]">
                        Sample Snapshot
                      </span>
                      <span className="font-mono-data text-[10px] text-[#A8A39B]">DEMO</span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-mono-data text-2xl font-semibold text-white">2.00%</p>
                      <p className="text-[11px] text-[#BDB8AF]">Illustrative Link CTR</p>
                    </div>
                    <p className="font-mono-data text-[10px] text-[#9E9990] border-t border-white/10 pt-2">
                      Fictional concept metric
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Campaign 02 Fashion + Smartphone Campaign 04 Travel Frame */}
              <div className="col-span-3 flex flex-col gap-5">
                <div
                  className="relative rounded-[10px] overflow-hidden border border-[#D9D3C8] bg-[#171717] h-[250px] group"
                  data-aos="fade-up"
                  data-aos-delay="160"
                >
                  <img
                    src={fashion.image}
                    alt={fashion.alt}
                    loading="eager"
                    className="w-full h-full object-cover campaign-zoom-media"
                  />
                  <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="font-mono-data text-[10px] text-[#FFE5DB]">
                      {fashion.index} · {fashion.brand}
                    </span>
                    <p className="font-display text-lg font-bold leading-tight mt-0.5">
                      {fashion.headline}
                    </p>
                  </div>
                </div>

                {/* Smartphone Travel Campaign Presentation */}
                <div
                  className="flex-1 rounded-[18px] bg-[#171717] p-2.5 border border-[#242424] flex flex-col"
                  data-aos="fade-up"
                  data-aos-delay="240"
                >
                  <div className="relative flex-1 rounded-[12px] overflow-hidden">
                    <img
                      src={travel.image}
                      alt={travel.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                    <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="font-mono-data text-[9px] px-2 py-0.5 rounded-[4px] bg-[#EF3F32] text-white">
                        {travel.index} · 9:16 REEL
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="font-display text-base font-bold leading-tight">
                        {travel.headline}
                      </p>
                      <p className="font-mono-data text-[9px] text-[#EAE4D8] mt-0.5">
                        {travel.brand}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AttentionFrame>
        </div>
      </div>
    </section>
  );
}
