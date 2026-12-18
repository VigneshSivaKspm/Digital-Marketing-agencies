import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { CaseStudyDetails } from '../components/CaseStudyDetails';
import { DemoNotice } from '../components/DemoNotice';

export function CaseStudies() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  return (
    <section
      id="case-studies"
      className="bg-[#171717] text-[#F7F4ED] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Campaign Case Studies"
            title="A Creative Idea Is Only the Beginning."
            description="Walk through four fictional strategic briefs connecting business challenges with demonstration deliverables and illustrative campaign framing."
            theme="dark"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.caseStudies} theme="dark" />
        </div>

        <div className="space-y-8">
          {CASE_STUDIES.map((cs, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={cs.id}
                data-aos="fade-up"
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-[#232323] border border-white/10 rounded-[14px] p-5 sm:p-8"
              >
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-[10px] aspect-[16/11] bg-[#101010] border border-white/10">
                    <img
                      src={cs.image}
                      alt={cs.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#EF3F32]">
                      Case Study {cs.number} · {cs.industry}
                    </span>
                  </div>

                  <h3 className="text-service-heading text-[#F7F4ED]">{cs.title}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="space-y-1.5">
                      <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#A8A39B]">
                        Business Challenge
                      </p>
                      <p className="text-sm text-[#CFC9BE] leading-relaxed">{cs.challenge}</p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#A8A39B]">
                        Illustrative Deliverables
                      </p>
                      <ul className="space-y-1">
                        {cs.deliverables.map((d) => (
                          <li key={d} className="text-xs sm:text-[13px] text-[#EAE4D8] flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#EF3F32] shrink-0" aria-hidden="true" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {cs.dataset && (
                    <div className="grid grid-cols-3 gap-3 p-3.5 rounded-[8px] bg-[#171717] border border-white/10">
                      {cs.dataset.metrics.map((m) => (
                        <div key={m.name}>
                          <p className="font-mono-data text-[10px] text-[#A8A39B]">{m.name}</p>
                          <p className="font-mono-data text-base sm:text-lg font-semibold text-white mt-0.5">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveCaseStudy(cs)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-white/25 text-sm font-semibold text-[#F7F4ED] hover:bg-[#EF3F32] hover:border-[#EF3F32] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                    >
                      <span>View Full Strategic Breakdown</span>
                      <ArrowUpRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyDetails
        caseStudy={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </section>
  );
}
