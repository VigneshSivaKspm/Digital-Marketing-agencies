import React from 'react';
import { METHODOLOGY_STAGES } from '../data/methodology';

export function ProcessTimeline() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {METHODOLOGY_STAGES.map((item, idx) => (
        <article
          key={item.stage}
          data-aos="fade-up"
          data-aos-delay={idx * 70}
          className="bg-white rounded-[12px] border border-[#D9D3C8] p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-[#171717] transition-colors"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#D9D3C8] pb-3">
              <span className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#C52B20]">
                Stage {item.stage}
              </span>
              <span className="font-mono-data text-[11px] text-[#66645F]">
                Creative Roadmap
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
              {item.title}
            </h3>
            <p className="text-[15px] text-[#66645F] leading-relaxed">{item.description}</p>
          </div>

          <div className="bg-[#F7F4ED] rounded-[8px] border border-[#D9D3C8] p-4 space-y-2">
            <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#171717]">
              Illustrative Deliverables
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {item.deliverables.map((del) => (
                <li key={del} className="text-xs text-[#242424] flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF3F32] mt-1.5 shrink-0" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
