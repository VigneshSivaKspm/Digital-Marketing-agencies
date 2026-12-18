import React from 'react';
import { SOCIAL_CONTENT_PILLARS } from '../data/contentCalendar';
import { SectionHeading } from '../components/SectionHeading';
import { PhoneMockup } from '../components/PhoneMockup';
import { SocialFeedPreview } from '../components/SocialFeedPreview';
import { ContentCalendar } from '../components/ContentCalendar';
import { Button } from '../components/Button';

export function SocialMediaStudio() {
  return (
    <section
      id="social-studio"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad border-t border-[#D9D3C8] scroll-mt-20"
    >
      <div className="agency-container space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Copy + 8 Content Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow="Social Media Content Studio"
              title="A Brand Worth Following. Content Worth Stopping For."
              description="Coordinated feeds, purposeful stories and consistent visual pillars replace last-minute posting with clear audience communication."
              theme="light"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SOCIAL_CONTENT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 50}
                  className="p-4 rounded-[8px] bg-white border border-[#D9D3C8] space-y-1"
                >
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#C52B20]">
                    Pillar 0{idx + 1}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#171717]">{pillar.title}</h3>
                  <p className="text-xs sm:text-[13px] text-[#66645F] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <Button href="#packages" variant="primary">
                Explore Content Planning
              </Button>
            </div>
          </div>

          {/* Right: Original Coordinated Smartphone Presentation */}
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="120">
            <PhoneMockup headerTitle="COORDINATED FEED · DEMO">
              <SocialFeedPreview />
            </PhoneMockup>
            <p className="text-center font-mono-data text-[11px] text-[#66645F] mt-3">
              Original social presentation interface — no live social publishing APIs connected.
            </p>
          </div>
        </div>

        {/* Interactive Seven-Day Morning & Evening Content Calendar */}
        <ContentCalendar />
      </div>
    </section>
  );
}
