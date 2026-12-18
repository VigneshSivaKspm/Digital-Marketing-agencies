import React from 'react';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { PackageComparison } from '../components/PackageComparison';
import { DemoNotice } from '../components/DemoNotice';

export function MarketingPackages() {
  return (
    <section
      id="packages"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Monthly Social Media Content Plans"
            title="Consistency Is a Strategy, Not an Accident."
            description="Illustrative monthly creative production scopes designed to show how social content calendars, short-form concepts and strategy align."
            theme="light"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.packages} />
        </div>

        <PackageComparison />
      </div>
    </section>
  );
}
