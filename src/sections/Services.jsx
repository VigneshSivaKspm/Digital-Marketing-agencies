import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceExplorer } from '../components/ServiceExplorer';
import { DemoNotice } from '../components/DemoNotice';

export function Services() {
  return (
    <section id="services" className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20">
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Digital Marketing Services Explorer"
            title="Everything Between Your Brand and Its Next Opportunity."
            description="Select any discipline below to inspect illustrative deliverables, strategic scope and bespoke visual presentation formats."
            theme="light"
          />
          <DemoNotice text="All 12 service disciplines represent static agency demonstration content." />
        </div>

        <ServiceExplorer />
      </div>
    </section>
  );
}
