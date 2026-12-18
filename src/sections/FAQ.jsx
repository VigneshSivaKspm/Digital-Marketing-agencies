import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';

export function FAQ() {
  return (
    <section
      id="faq"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Marketing Questions. Honest Answers."
              description="Clear, non-exaggerated answers explaining organic vs paid channels, reporting transparency and demonstration scope."
              theme="light"
            />
          </div>

          <div className="lg:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
