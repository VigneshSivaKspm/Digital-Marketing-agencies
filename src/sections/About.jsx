import React from 'react';
import studioImg from '../assets/about/agency-studio.jpg';
import { SectionHeading } from '../components/SectionHeading';
import { AttentionFrame } from '../components/AttentionFrame';

const CORE_VALUES = [
  'Creativity with purpose.',
  'Strategic clarity.',
  'Honest communication.',
  'Original thinking.',
  'Consistent execution.',
  'Responsible marketing.',
  'Continuous improvement.',
  'Customer-focused collaboration.',
];

export function About() {
  return (
    <section id="about" className="bg-[#F7F4ED] text-[#171717] agency-section-pad border-t border-[#D9D3C8] scroll-mt-20">
      <div className="agency-container space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About LEO Digital"
              title="Creative Minds. Strategic Thinking. Meaningful Marketing."
              theme="light"
            />
            <div className="space-y-4 text-[16px] text-[#242424] leading-relaxed">
              <p>
                LEO Digital is a demonstration digital marketing agency brand built around the
                relationship between creative communication and strategic business growth.
              </p>
              <p>
                Our concept brings together social media marketing, advertising, branding, content
                production, search optimisation and marketing analytics within one professionally
                organised agency experience.
              </p>
              <p>
                We believe effective marketing begins with understanding the business, the audience
                and the message that needs to be communicated. From individual social media creatives
                to integrated campaign concepts, LEO Digital demonstrates how thoughtful strategy and
                original creative work can support a consistent digital presence.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up">
            <AttentionFrame label="Creative Studio Mood Board · Demo">
              <div className="overflow-hidden rounded-[10px] border border-[#D9D3C8] aspect-[4/3] bg-[#EAE4D8]">
                <img
                  src={studioImg}
                  alt="LEO Digital creative agency studio table with colour swatches, printed campaign poster proofs and cinema camera lens"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </AttentionFrame>
          </div>
        </div>

        {/* Mission, Vision & Core Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 bg-white rounded-[12px] border border-[#D9D3C8] p-6 sm:p-7 space-y-2.5">
            <span className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#C52B20]">
              Mission
            </span>
            <p className="font-display text-lg font-bold text-[#171717] leading-snug">
              To demonstrate a modern marketing approach that combines meaningful communication,
              original creativity and business-focused strategic thinking.
            </p>
          </div>

          <div className="lg:col-span-4 bg-white rounded-[12px] border border-[#D9D3C8] p-6 sm:p-7 space-y-2.5">
            <span className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#2455E6]">
              Vision
            </span>
            <p className="font-display text-lg font-bold text-[#171717] leading-snug">
              To represent a creative agency experience where brands can communicate more clearly,
              build memorable digital identities and explore marketing opportunities responsibly.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#EAE4D8]/60 rounded-[12px] border border-[#D9D3C8] p-6 sm:p-7 space-y-3">
            <span className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#171717]">
              Core Values
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
              {CORE_VALUES.map((val) => (
                <li key={val} className="text-xs sm:text-[13px] font-medium text-[#242424] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF3F32] mt-1.5 shrink-0" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large Editorial Brand Philosophy Statement */}
        <blockquote
          data-aos="fade-up"
          className="border-y border-[#D9D3C8] py-10 lg:py-14 text-center max-w-5xl mx-auto"
        >
          <p className="text-editorial-statement text-[#171717]">
            &ldquo;We don&apos;t believe in creating more noise. We believe in making the{' '}
            <span className="text-[#EF3F32]">right message matter.</span>&rdquo;
          </p>
        </blockquote>
      </div>
    </section>
  );
}
