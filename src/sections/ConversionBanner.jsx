import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../components/Button';
import { AttentionFrame } from '../components/AttentionFrame';

export function ConversionBanner() {
  return (
    <section className="bg-[#EF3F32] text-[#F7F4ED] py-16 lg:py-28 overflow-hidden">
      <div className="agency-container">
        <AttentionFrame showMarks className="border border-white/25 rounded-[14px] p-7 sm:p-12 lg:p-16 bg-[#C52B20]/35">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6" data-aos="fade-up">
              <p className="font-mono-data text-xs uppercase tracking-[0.14em] text-[#FFE5DB]">
                IMPACT · THE ART AND SCIENCE OF ATTENTION
              </p>
              <h2 className="text-editorial-statement text-[#F7F4ED] uppercase">
                LET&apos;S MAKE
                <br />
                YOUR BRAND
                <br />
                IMPOSSIBLE TO IGNORE.
              </h2>
              <p className="text-base sm:text-lg text-[#FFE5DB] max-w-2xl leading-relaxed">
                Explore creative campaigns, digital marketing strategies and brand communication
                concepts designed around the possibilities of your business.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button href="#contact" variant="ivory">
                  Plan Your Next Campaign
                </Button>
                <Button href="#work" variant="secondary" theme="dark">
                  Explore Our Creative Work
                </Button>
              </div>
            </div>

            {/* Large Editorial Directional Graphic */}
            <div
              className="lg:col-span-4 flex lg:justify-end items-end"
              aria-hidden="true"
              data-aos="fade-up"
              data-aos-delay="120"
            >
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[12px] border-2 border-[#F7F4ED]/60 flex items-center justify-center bg-[#171717]/20">
                <ArrowUpRight className="w-16 h-16 sm:w-20 sm:h-20 text-[#F7F4ED]" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </AttentionFrame>
      </div>
    </section>
  );
}
