import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured) || TESTIMONIALS[0];
  const supporting = TESTIMONIALS.filter((t) => t.id !== featured.id);

  return (
    <section
      aria-label="Demonstration client testimonials"
      className="bg-[#171717] text-[#F7F4ED] agency-section-pad"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Demonstration Client Perspectives"
            title="Good Marketing Begins With a Good Relationship."
            theme="dark"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.testimonials} theme="dark" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Large Featured Quotation */}
          <blockquote
            data-aos="fade-up"
            className="lg:col-span-6 bg-[#232323] border border-[#EF3F32]/50 rounded-[12px] p-7 sm:p-10 flex flex-col justify-between space-y-8"
          >
            <p className="font-display text-2xl sm:text-3xl lg:text-[32px] font-semibold text-[#F7F4ED] leading-[1.22]">
              &ldquo;{featured.quote}&rdquo;
            </p>
            <footer className="border-t border-white/10 pt-4">
              <p className="font-display font-bold text-base text-[#FFE5DB]">{featured.author}</p>
              <p className="font-mono-data text-xs text-[#A8A39B]">{featured.role}</p>
            </footer>
          </blockquote>

          {/* Three Supporting Quotations */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {supporting.map((item, idx) => (
              <blockquote
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="bg-[#232323]/70 border border-white/10 rounded-[10px] p-5 sm:p-6 flex flex-col justify-between space-y-4"
              >
                <p className="text-[15px] sm:text-base text-[#EAE4D8] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer>
                  <p className="font-display font-bold text-sm text-[#F7F4ED]">{item.author}</p>
                  <p className="font-mono-data text-[11px] text-[#9E9990]">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
