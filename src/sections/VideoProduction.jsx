import React, { useState } from 'react';
import { Film, ArrowUpRight } from 'lucide-react';
import { VIDEO_CONCEPTS, VIDEO_PRODUCTION_CATEGORIES } from '../data/videoConcepts';
import { SectionHeading } from '../components/SectionHeading';
import { StoryboardPreview } from '../components/StoryboardPreview';
import { DemoNotice } from '../components/DemoNotice';

export function VideoProduction() {
  const [activeStoryboard, setActiveStoryboard] = useState(null);

  return (
    <section
      id="video"
      className="bg-[#171717] text-[#F7F4ED] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Creative Media & Video Production"
            title="Turn Ideas Into Experiences."
            description="Static commercial storyboards and vertical reel direction built around pacing, sound design and visual clarity."
            theme="dark"
          />
          <DemoNotice
            text="Static storyboard presentations — no fake video players or unlicensed footage."
            theme="dark"
          />
        </div>

        {/* 12 Creative Production Categories */}
        <div className="flex flex-wrap gap-2">
          {VIDEO_PRODUCTION_CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="font-mono-data text-[11px] px-3 py-1.5 rounded-[4px] bg-[#232323] border border-white/10 text-[#EAE4D8]"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* 4 Cinematic Storyboard Concepts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {VIDEO_CONCEPTS.map((concept, idx) => {
            const colClass =
              concept.format.includes('16:9')
                ? 'lg:col-span-7'
                : concept.format.includes('4:5')
                ? 'lg:col-span-5'
                : idx === 0
                ? 'lg:col-span-5'
                : 'lg:col-span-7';

            return (
              <article
                key={concept.id}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className={`${colClass} bg-[#232323] border border-white/10 rounded-[12px] overflow-hidden flex flex-col justify-between group`}
              >
                <div className="relative aspect-[16/10] bg-[#101010] overflow-hidden">
                  <img
                    src={concept.image}
                    alt={concept.alt}
                    loading="lazy"
                    className="w-full h-full object-cover campaign-zoom-media"
                  />
                  <div className="editorial-poster-scrim absolute inset-0" aria-hidden="true" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] bg-[#171717]/85 text-[#F7F4ED]">
                      Concept {concept.number} · {concept.format}
                    </span>
                    <span className="font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] bg-[#EF3F32] text-white">
                      {concept.duration}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono-data text-xs text-[#FFE5DB]">{concept.brand}</p>
                    <h3 className="font-display text-2xl font-bold text-[#F7F4ED]">
                      {concept.title}
                    </h3>
                    <p className="text-sm text-[#CFC9BE] leading-relaxed">{concept.description}</p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveStoryboard(concept)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[6px] bg-white/10 hover:bg-[#EF3F32] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                    >
                      <Film className="w-4 h-4" aria-hidden="true" />
                      <span>View Storyboard</span>
                      <ArrowUpRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <StoryboardPreview
        concept={activeStoryboard}
        onClose={() => setActiveStoryboard(null)}
      />
    </section>
  );
}
