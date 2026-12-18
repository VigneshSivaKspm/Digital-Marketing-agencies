import React from 'react';
import { Check } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';
import { BRAND_CONFIG } from '../config/brand';

export function CaseStudyDetails({ caseStudy, onClose }) {
  if (!caseStudy) return null;

  return (
    <AccessibleModal
      isOpen={Boolean(caseStudy)}
      onClose={onClose}
      title={caseStudy.title}
      subtitle={`Fictional Case Study ${caseStudy.number} · ${caseStudy.industry}`}
    >
      <div className="space-y-6">
        <div className="overflow-hidden rounded-[10px] border border-[#D9D3C8] aspect-[16/9] bg-[#171717]">
          <img
            src={caseStudy.image}
            alt={caseStudy.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <DemoNotice text={BRAND_CONFIG.demoNotices.caseStudies} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white p-5 rounded-[8px] border border-[#D9D3C8] space-y-2">
            <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20]">
              Business Challenge
            </h4>
            <p className="text-sm text-[#242424] leading-relaxed">{caseStudy.challenge}</p>
          </div>
          <div className="bg-white p-5 rounded-[8px] border border-[#D9D3C8] space-y-2">
            <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
              Creative Direction
            </h4>
            <p className="text-sm text-[#242424] leading-relaxed">{caseStudy.creativeDirection}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#EAE4D8]/60 p-5 rounded-[8px] border border-[#D9D3C8] space-y-3">
            <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#171717]">
              Demonstration Strategy
            </h4>
            <ul className="space-y-2">
              {caseStudy.strategy.map((step) => (
                <li key={step} className="flex items-start gap-2 text-sm text-[#242424]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF3F32] mt-2 shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#EAE4D8]/60 p-5 rounded-[8px] border border-[#D9D3C8] space-y-3">
            <h4 className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#171717]">
              Illustrative Deliverables
            </h4>
            <ul className="space-y-2">
              {caseStudy.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#242424]">
                  <Check className="w-4 h-4 text-[#C52B20] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {caseStudy.dataset && (
          <div className="bg-[#171717] text-[#F7F4ED] p-5 rounded-[10px] space-y-4">
            <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#EF3F32]">
              {caseStudy.dataset.label}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {caseStudy.dataset.metrics.map((m) => (
                <div key={m.name} className="p-3.5 rounded-[8px] bg-[#232323] border border-white/10">
                  <p className="font-mono-data text-[11px] text-[#BDB8AF]">{m.name}</p>
                  <p className="font-mono-data text-xl font-semibold text-white mt-1">{m.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#BDB8AF]">{caseStudy.dataset.note}</p>
          </div>
        )}
      </div>
    </AccessibleModal>
  );
}
