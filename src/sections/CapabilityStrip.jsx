import React from 'react';
import { Palette, Camera, MessageCircle, Target, ChartNoAxesCombined } from 'lucide-react';

const CAPABILITIES = [
  {
    title: 'Brand Strategy',
    support: 'Build a clear and memorable identity',
    Icon: Palette,
  },
  {
    title: 'Creative Content',
    support: 'Communicate through original visual experiences',
    Icon: Camera,
  },
  {
    title: 'Social Media',
    support: 'Maintain meaningful audience communication',
    Icon: MessageCircle,
  },
  {
    title: 'Paid Advertising',
    support: 'Align campaigns with defined marketing objectives',
    Icon: Target,
  },
  {
    title: 'Marketing Analytics',
    support: 'Understand performance through relevant metrics',
    Icon: ChartNoAxesCombined,
  },
];

export function CapabilityStrip() {
  return (
    <section
      aria-label="Core marketing capabilities"
      className="bg-[#EAE4D8]/60 border-y border-[#D9D3C8]"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D9D3C8]">
          {CAPABILITIES.map(({ title, support, Icon }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-2.5 text-[#C52B20]">
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#171717]">{title}</h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[#66645F] leading-relaxed">{support}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
