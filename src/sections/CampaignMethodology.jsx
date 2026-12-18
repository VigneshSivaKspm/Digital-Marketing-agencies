import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ProcessTimeline } from '../components/ProcessTimeline';

export function CampaignMethodology() {
  return (
    <section
      id="methodology"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <SectionHeading
          eyebrow="Campaign Development Methodology"
          title="Great Campaigns Are Built, Not Guessed."
          description="A structured six-stage production rhythm moving from business discovery to disciplined creative refinement."
          theme="light"
        />

        <ProcessTimeline />
      </div>
    </section>
  );
}
