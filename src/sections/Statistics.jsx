import React from 'react';
import { ILLUSTRATIVE_STATISTICS, CAPABILITY_INDICATORS } from '../data/statistics';
import { BRAND_CONFIG } from '../config/brand';
import { DemoNotice } from '../components/DemoNotice';

export function Statistics() {
  return (
    <section
      aria-label="Agency capabilities and illustrative demonstration statistics"
      className="bg-[#171717] text-[#F7F4ED] py-16 lg:py-24"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
          <p className="font-mono-data text-xs uppercase tracking-[0.12em] text-[#EF3F32]">
            Agency Capabilities &amp; Scale Indicators
          </p>
          <DemoNotice text={BRAND_CONFIG.demoNotices.statistics} theme="dark" />
        </div>

        {/* Oversized Typography Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {ILLUSTRATIVE_STATISTICS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="space-y-2 border-l border-white/15 pl-4 sm:pl-5"
            >
              <p className="text-large-stat text-[#F7F4ED]">{stat.value}</p>
              <p className="font-display text-sm sm:text-base font-bold text-[#FFE5DB]">
                {stat.label}
              </p>
              <p className="font-mono-data text-[11px] text-[#9E9990]">{stat.context}</p>
            </div>
          ))}
        </div>

        {/* Supporting Capability Indicators */}
        <div className="pt-8 border-t border-white/10">
          <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#A8A39B] mb-4">
            Supporting Capability Indicators
          </p>
          <div className="flex flex-wrap gap-2.5">
            {CAPABILITY_INDICATORS.map((item) => (
              <span
                key={item}
                className="px-3.5 py-2 rounded-[6px] bg-[#232323] border border-white/10 text-xs sm:text-sm text-[#EAE4D8]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
