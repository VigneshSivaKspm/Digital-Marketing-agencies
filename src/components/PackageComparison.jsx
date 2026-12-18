import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PACKAGES, PACKAGE_TERMS_NOTES } from '../data/packages';
import { Button } from './Button';

export function PackageComparison() {
  const [highlightedId, setHighlightedId] = useState('brand-momentum');

  return (
    <div className="space-y-8">
      {/* Editorial Comparison Rows / Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PACKAGES.map((pkg, idx) => {
          const isSelected = highlightedId === pkg.id;
          return (
            <div
              key={pkg.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className={`rounded-[12px] border p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                isSelected
                  ? 'bg-[#171717] text-[#F7F4ED] border-[#EF3F32]'
                  : 'bg-white text-[#242424] border-[#D9D3C8]'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-data text-xs uppercase tracking-[0.08em] ${
                      isSelected ? 'text-[#EF3F32]' : 'text-[#C52B20]'
                    }`}
                  >
                    Demo Plan {pkg.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHighlightedId(pkg.id)}
                    className={`font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3F32] ${
                      isSelected
                        ? 'border-[#EF3F32] bg-[#EF3F32] text-white'
                        : 'border-[#D9D3C8] text-[#66645F] hover:border-[#171717]'
                    }`}
                  >
                    {isSelected ? 'Focused' : 'Compare'}
                  </button>
                </div>

                <div>
                  <h3
                    className={`font-display text-2xl sm:text-3xl font-bold ${
                      isSelected ? 'text-[#F7F4ED]' : 'text-[#171717]'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-mono-data text-3xl sm:text-4xl font-semibold">
                      {pkg.price}
                    </span>
                    <span
                      className={`font-mono-data text-xs ${
                        isSelected ? 'text-[#BDB8AF]' : 'text-[#66645F]'
                      }`}
                    >
                      {pkg.cadence}
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSelected ? 'text-[#CFC9BE]' : 'text-[#66645F]'
                    }`}
                  >
                    {pkg.summary}
                  </p>
                </div>

                <div
                  className={`pt-5 border-t space-y-2.5 ${
                    isSelected ? 'border-white/15' : 'border-[#D9D3C8]'
                  }`}
                >
                  <p
                    className={`font-mono-data text-[11px] uppercase tracking-[0.08em] ${
                      isSelected ? 'text-[#EAE4D8]' : 'text-[#66645F]'
                    }`}
                  >
                    Illustrative Monthly Scope
                  </p>
                  <ul className="space-y-2.5">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className="w-4 h-4 text-[#EF3F32] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8">
                <Button
                  href="#contact"
                  variant={isSelected ? 'primary' : 'secondary'}
                  theme={isSelected ? 'dark' : 'light'}
                  className="w-full"
                >
                  Explore a Custom Marketing Plan
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mandatory Package Transparency Notes */}
      <div className="bg-[#EAE4D8]/70 border border-[#D9D3C8] rounded-[10px] p-5 sm:p-6">
        <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#C52B20] mb-3">
          Demonstration Scope &amp; Non-Subscription Notice
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PACKAGE_TERMS_NOTES.map((note) => (
            <div key={note} className="text-xs sm:text-[13px] text-[#242424] flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#171717] mt-1.5 shrink-0" />
              <span>{note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
