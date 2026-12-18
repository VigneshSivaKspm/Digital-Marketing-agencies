import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <div className="divide-y divide-[#D9D3C8] border-y border-[#D9D3C8]">
      {FAQS.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const buttonId = `${item.id}-button`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full min-h-[56px] py-4 px-2 flex items-center justify-between gap-4 text-left hover:text-[#C52B20] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] rounded-[4px]"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono-data text-xs text-[#C52B20] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-semibold text-[#171717]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#66645F] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#C52B20]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pl-8 pr-4"
            >
              <p className="text-[15px] sm:text-base text-[#66645F] leading-relaxed max-w-3xl">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
