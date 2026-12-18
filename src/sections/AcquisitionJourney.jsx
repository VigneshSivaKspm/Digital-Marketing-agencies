import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { CustomerJourney } from '../components/CustomerJourney';

export function AcquisitionJourney() {
  return (
    <section
      id="strategy"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <SectionHeading
          eyebrow="Digital Customer Acquisition Journey"
          title="Every Customer Journey Begins Somewhere."
          description="Connect brand awareness, educational depth, consideration clarity and polite customer follow-through into one understandable system."
          theme="light"
        />
        <CustomerJourney />
      </div>
    </section>
  );
}
