import React, { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { SEVEN_DAY_CONTENT_PLAN } from '../data/contentCalendar';

export function ContentCalendar() {
  const [selectedDay, setSelectedDay] = useState(SEVEN_DAY_CONTENT_PLAN[0]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D9D3C8]">
        <div className="flex items-center gap-2.5">
          <CalendarDays className="w-5 h-5 text-[#C52B20]" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#171717]">
            Demonstration Seven-Day Content Plan
          </h3>
        </div>
        <span className="font-mono-data text-xs text-[#66645F]">
          Select any day to preview distinct creative direction
        </span>
      </div>

      {/* Seven Distinct Day Cards */}
      <div
        role="tablist"
        aria-label="Seven-day social media content plan"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
      >
        {SEVEN_DAY_CONTENT_PLAN.map((slot) => {
          const isSelected = selectedDay.day === slot.day;
          return (
            <button
              key={slot.day}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedDay(slot)}
              className={`text-left p-3 rounded-[8px] border transition-all min-h-[112px] flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] ${
                isSelected
                  ? 'bg-[#171717] text-[#F7F4ED] border-[#EF3F32] shadow-md'
                  : 'bg-white text-[#242424] border-[#D9D3C8] hover:border-[#171717]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono-data text-[11px] font-semibold tracking-[0.08em] ${
                    isSelected ? 'text-[#EF3F32]' : 'text-[#C52B20]'
                  }`}
                >
                  {slot.shortDay}
                </span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: slot.accent }}
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-1 mt-2">
                <p className="text-[11px] font-semibold leading-tight">{slot.morning}</p>
                <p
                  className={`text-[10px] leading-tight ${
                    isSelected ? 'text-[#BDB8AF]' : 'text-[#66645F]'
                  }`}
                >
                  {slot.evening}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Day Distinct Creative Preview */}
      <div
        role="tabpanel"
        aria-label={`${selectedDay.day} creative concept preview`}
        className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white border border-[#D9D3C8] rounded-[12px] p-5 sm:p-6 items-center"
      >
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] max-h-[340px] w-full overflow-hidden rounded-[10px] bg-[#171717]">
            <img
              src={selectedDay.image}
              alt={`${selectedDay.day} sample creative for ${selectedDay.brandExample}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute top-3 left-3">
              <span className="font-mono-data text-[10px] px-2.5 py-1 rounded-[4px] bg-[#F7F4ED] text-[#171717]">
                {selectedDay.creativeFormat}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#FFE5DB]">
                {selectedDay.brandExample} (Demo)
              </p>
              <p className="font-display text-lg font-bold leading-snug mt-0.5">
                {selectedDay.creativeTitle}
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-data text-xs uppercase tracking-[0.08em] px-2.5 py-1 rounded-[4px] bg-[#FFE5DB] text-[#C52B20]">
              {selectedDay.day} Schedule
            </span>
            <span className="font-mono-data text-xs text-[#66645F]">
              {selectedDay.creativeFormat}
            </span>
          </div>

          <h4 className="font-display text-2xl font-bold text-[#171717]">
            {selectedDay.creativeTitle}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-[8px] bg-[#F7F4ED] border border-[#D9D3C8]">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#C52B20]">
                Morning Content
              </p>
              <p className="text-sm font-semibold text-[#171717] mt-1">{selectedDay.morning}</p>
            </div>
            <div className="p-3.5 rounded-[8px] bg-[#F7F4ED] border border-[#D9D3C8]">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#2455E6]">
                Evening Content
              </p>
              <p className="text-sm font-semibold text-[#171717] mt-1">{selectedDay.evening}</p>
            </div>
          </div>

          <div className="p-4 rounded-[8px] bg-[#EAE4D8]/50 border border-[#D9D3C8]">
            <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#66645F] mb-1">
              Sample Caption Copy
            </p>
            <p className="text-sm text-[#242424] leading-relaxed italic">
              &ldquo;{selectedDay.caption}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
