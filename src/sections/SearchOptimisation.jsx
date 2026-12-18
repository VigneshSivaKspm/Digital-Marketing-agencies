import React from 'react';
import { Search } from 'lucide-react';
import {
  SEO_CATEGORIES,
  ILLUSTRATIVE_SEO_RANKINGS,
  ILLUSTRATIVE_TECHNICAL_CHECKS,
} from '../data/seoExamples';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function SearchOptimisation() {
  return (
    <section
      id="seo"
      className="bg-[#E8EEFF] text-[#171717] agency-section-pad border-y border-[#D9D3C8] scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Search Engine Optimisation"
            title="Be Discoverable When It Matters Most."
            description="Structured content, search-intent alignment and clean technical foundations help customers find accurate business information without relying on guaranteed ranking claims."
            theme="light"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.seo} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Original Fictional Search Experience & Technical Assessment */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            {/* Original Search Result Preview (Not a copy of Google UI) */}
            <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#D9D3C8] pb-3">
                <span className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
                  Original Search Discovery Concept
                </span>
                <span className="font-mono-data text-[10px] text-[#66645F]">Sample Query</span>
              </div>

              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-[6px] bg-[#F7F4ED] border border-[#D9D3C8]">
                <Search className="w-4 h-4 text-[#2455E6] shrink-0" aria-hidden="true" />
                <span className="font-mono-data text-xs sm:text-sm text-[#171717]">
                  residential interior design in sample city
                </span>
              </div>

              <div className="p-4 rounded-[8px] bg-[#F7F4ED] border-l-4 border-[#2455E6] space-y-1.5">
                <p className="font-mono-data text-[11px] text-[#66645F]">
                  sample-interiors.demo/services/residential-architecture
                </p>
                <p className="font-display text-lg font-bold text-[#171717]">
                  Atelier Living — Residential Interior &amp; Modular Kitchen Planning
                </p>
                <p className="text-xs sm:text-sm text-[#66645F] leading-relaxed">
                  Explore room-by-room residential design, transparent project process guides and
                  local studio consultations in Sample City.
                </p>
              </div>
            </div>

            {/* Illustrative Technical Assessment */}
            <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 sm:p-6 space-y-3.5">
              <h3 className="font-display text-lg font-bold text-[#171717]">
                Illustrative Website Structure Assessment
              </h3>
              <div className="space-y-2.5">
                {ILLUSTRATIVE_TECHNICAL_CHECKS.map((chk) => (
                  <div
                    key={chk.item}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-[6px] bg-[#F7F4ED] border border-[#D9D3C8]"
                  >
                    <span className="text-xs sm:text-sm text-[#242424] font-medium">{chk.item}</span>
                    <span className="font-mono-data text-[11px] px-2.5 py-0.5 rounded-[4px] bg-[#2455E6] text-white">
                      {chk.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Illustrative Keyword Visibility Table + SVG Comparison */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up" data-aos-delay="90">
            <div className="bg-white rounded-[12px] border border-[#D9D3C8] overflow-hidden">
              <div className="px-5 py-4 border-b border-[#D9D3C8] bg-[#171717] text-[#F7F4ED] flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-bold">
                  Illustrative Search Visibility Example
                </h3>
                <span className="font-mono-data text-[10px] text-[#FFE5DB]">
                  FICTIONAL SCENARIO
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#D9D3C8] bg-[#F7F4ED] font-mono-data text-[11px] uppercase text-[#66645F]">
                      <th className="py-3 px-4">Sample Keyword</th>
                      <th className="py-3 px-4">Before (Ex.)</th>
                      <th className="py-3 px-4">After (Ex.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D9D3C8] text-sm">
                    {ILLUSTRATIVE_SEO_RANKINGS.map((row) => (
                      <tr key={row.keyword}>
                        <td className="py-3 px-4">
                          <p className="font-medium text-[#171717]">{row.keyword}</p>
                          <p className="font-mono-data text-[10px] text-[#66645F]">{row.intent}</p>
                        </td>
                        <td className="py-3 px-4 font-mono-data text-[#66645F]">#{row.before}</td>
                        <td className="py-3 px-4 font-mono-data font-semibold text-[#2455E6]">
                          #{row.after}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3 bg-[#F7F4ED] border-t border-[#D9D3C8]">
                <p className="font-mono-data text-[11px] text-[#66645F]">
                  {BRAND_CONFIG.demoNotices.seo} Search outcomes depend on competition, website
                  quality and search engine behaviour.
                </p>
              </div>
            </div>

            {/* 7 SEO Service Categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SEO_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="p-4 rounded-[8px] bg-white border border-[#D9D3C8] space-y-1"
                >
                  <h4 className="font-display text-sm font-bold text-[#171717]">{cat.title}</h4>
                  <p className="text-xs text-[#66645F] leading-relaxed">{cat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
