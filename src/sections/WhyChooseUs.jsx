import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import urbanCoffeeImg from '../assets/campaigns/urban-coffee.jpg';
import modeAvenueImg from '../assets/campaigns/mode-avenue.jpg';

const DIFFERENTIATORS = [
  {
    num: '01',
    title: 'Strategy Before Design',
    text: 'Understand the business objective before producing individual advertisements or social media creatives.',
  },
  {
    num: '02',
    title: 'Original Creative Direction',
    text: 'Develop distinct visual concepts that reflect the identity of the business.',
  },
  {
    num: '03',
    title: 'Industry-Specific Communication',
    text: 'Adapt marketing messages according to the intended audience and business category.',
  },
  {
    num: '04',
    title: 'Consistent Brand Presence',
    text: 'Maintain a coherent identity across relevant communication channels.',
  },
  {
    num: '05',
    title: 'Creative and Performance Alignment',
    text: 'Connect advertising artwork with appropriate campaign objectives and reporting considerations.',
  },
  {
    num: '06',
    title: 'Meaningful Reporting',
    text: 'Present relevant metrics in a format that business owners can understand.',
  },
  {
    num: '07',
    title: 'Responsible Marketing',
    text: 'Avoid misleading promises, unsupported claims and inappropriate customer targeting.',
  },
  {
    num: '08',
    title: 'Continuous Creative Improvement',
    text: 'Explore new content ideas and testing opportunities based on defined business requirements.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20">
      <div className="agency-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Asymmetric Left Editorial Anchor & Selective Campaign Imagery */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Choose LEO Digital"
              title="More Than Posting. More Than Advertising."
              description="Eight creative and strategic principles demonstrating how disciplined communication builds lasting commercial relevance."
              theme="light"
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[10px] border border-[#D9D3C8] aspect-[4/5]">
                <img
                  src={urbanCoffeeImg}
                  alt="Editorial coffee campaign composition"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[10px] border border-[#D9D3C8] aspect-[4/5] mt-6">
                <img
                  src={modeAvenueImg}
                  alt="Editorial fashion campaign composition"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Asymmetric Numbered Editorial Rows (Not 8 identical cards) */}
          <div className="lg:col-span-7 divide-y divide-[#D9D3C8] border-y border-[#D9D3C8]">
            {DIFFERENTIATORS.map((item, idx) => (
              <div
                key={item.num}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 50}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono-data text-sm font-semibold text-[#C52B20]">
                    {item.num}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-xl font-bold text-[#171717]">{item.title}</h3>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-sm sm:text-[15px] text-[#66645F] leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
