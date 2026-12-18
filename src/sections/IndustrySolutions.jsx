import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { IndustrySelector } from '../components/IndustrySelector';

export function IndustrySolutions() {
  return (
    <section
      id="industries"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <SectionHeading
          eyebrow="Industry-Specific Marketing Solutions"
          title="Different Businesses Need Different Stories."
          description="Select an industry below to explore tailored marketing concepts, creative framing and appropriate audience communication."
          theme="light"
        />

        <IndustrySelector />
      </div>
    </section>
  );
}
