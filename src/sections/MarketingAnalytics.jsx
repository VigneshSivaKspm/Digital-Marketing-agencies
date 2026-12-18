import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { ReportPreview } from '../components/ReportPreview';
import { DemoNotice } from '../components/DemoNotice';

export function MarketingAnalytics() {
  return (
    <section
      id="analytics"
      className="bg-[#EAE4D8] text-[#171717] agency-section-pad border-y border-[#D9D3C8] scroll-mt-20"
    >
      <div className="agency-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Marketing Analytics & Reporting"
            title="Know What's Working. Understand What Could Work Better."
            description="Switch across predefined static reporting views to see how monthly creative, paid media and search observations are structured."
            theme="light"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.analytics} />
        </div>

        <ReportPreview />
      </div>
    </section>
  );
}
