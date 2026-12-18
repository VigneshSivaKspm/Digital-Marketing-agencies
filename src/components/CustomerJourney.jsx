import React from 'react';
import { Eye, Lightbulb, Layers, MousePointerClick, MessageCircle, ArrowRight } from 'lucide-react';

const JOURNEY_STAGES = [
  {
    number: '01',
    title: 'Awareness',
    Icon: Eye,
    behaviour: 'Discovering a business, product or service.',
    concepts: ['Brand campaigns', 'Social media content', 'Video advertising', 'Search visibility'],
    accent: 'border-[#EF3F32]',
  },
  {
    number: '02',
    title: 'Interest',
    Icon: Lightbulb,
    behaviour: 'Exploring the business and learning about relevant offerings.',
    concepts: ['Educational content', 'Product showcases', 'Informational advertisements', 'Website experiences'],
    accent: 'border-[#2455E6]',
  },
  {
    number: '03',
    title: 'Consideration',
    Icon: Layers,
    behaviour: 'Comparing available options and understanding relevant benefits.',
    concepts: ['Product information', 'Comparison content', 'Landing pages', 'Frequently asked questions'],
    accent: 'border-[#171717]',
  },
  {
    number: '04',
    title: 'Action',
    Icon: MousePointerClick,
    behaviour: 'Taking a relevant next step such as requesting information or visiting a business.',
    concepts: [
      'Clear CTA design',
      'Lead-focused campaign concepts',
      'Conversion-friendly interfaces',
      'Appropriate customer communication',
    ],
    accent: 'border-[#C52B20]',
  },
  {
    number: '05',
    title: 'Retention',
    Icon: MessageCircle,
    behaviour: 'Continuing a meaningful relationship with the business.',
    concepts: [
      'Relevant updates',
      'Customer communication',
      'Useful content',
      'Permission-based email communication',
    ],
    accent: 'border-[#2455E6]',
  },
];

export function CustomerJourney() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
        {JOURNEY_STAGES.map((stage, idx) => {
          const IconComp = stage.Icon;
          return (
            <div
              key={stage.number}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className={`relative bg-white rounded-[10px] border border-[#D9D3C8] border-t-4 ${stage.accent} p-5 flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-data text-xs font-semibold text-[#C52B20]">
                    STAGE {stage.number}
                  </span>
                  <div className="w-9 h-9 rounded-[6px] bg-[#F7F4ED] border border-[#D9D3C8] flex items-center justify-center text-[#171717]">
                    <IconComp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#171717]">{stage.title}</h3>

                <div className="space-y-1">
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#66645F]">
                    Customer Behaviour
                  </p>
                  <p className="text-sm text-[#242424] leading-relaxed">{stage.behaviour}</p>
                </div>

                <div className="pt-2 border-t border-[#D9D3C8] space-y-2">
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#2455E6]">
                    Marketing Concepts
                  </p>
                  <ul className="space-y-1.5">
                    {stage.concepts.map((c) => (
                      <li key={c} className="text-xs text-[#242424] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EF3F32] mt-1.5 shrink-0" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {idx < JOURNEY_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden xl:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[#171717] text-white items-center justify-center shadow-xs"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="font-mono-data text-xs text-[#66645F] bg-[#EAE4D8]/60 border border-[#D9D3C8] rounded-[8px] px-4 py-3">
        Note on real customer behaviour: Real buyer journeys are often nonlinear — people may move
        between search, social proof and brand touchpoints multiple times before taking action, and
        patterns vary widely across businesses.
      </p>
    </div>
  );
}
