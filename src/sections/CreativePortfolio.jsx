import React, { useMemo, useState } from 'react';
import { CAMPAIGNS, PORTFOLIO_CATEGORIES } from '../data/campaigns';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { PortfolioFilter } from '../components/PortfolioFilter';
import { CampaignCard } from '../components/CampaignCard';
import { CampaignDetails } from '../components/CampaignDetails';
import { DemoNotice } from '../components/DemoNotice';

export function CreativePortfolio() {
  const [activeCategory, setActiveCategory] = useState('All Work');
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const filteredCampaigns = useMemo(() => {
    if (activeCategory === 'All Work') return CAMPAIGNS;
    return CAMPAIGNS.filter((c) => c.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="bg-[#171717] text-[#F7F4ED] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-10 lg:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Creative Portfolio"
            title="The Work Speaks Before We Do."
            description="Explore a curated collection of fictional marketing campaigns, brand experiences and advertising creative concepts developed to demonstrate the possibilities of professional digital marketing."
            theme="dark"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.portfolio} theme="dark" />
        </div>

        <PortfolioFilter
          categories={PORTFOLIO_CATEGORIES}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {filteredCampaigns.map((campaign, idx) => {
            const isFirstFeatured = activeCategory === 'All Work' && idx === 0;
            const colSpanClass = isFirstFeatured
              ? 'md:col-span-2 lg:col-span-12'
              : idx % 3 === 1
              ? 'lg:col-span-5'
              : idx % 3 === 2
              ? 'lg:col-span-7'
              : 'lg:col-span-6';

            const variant = isFirstFeatured
              ? 'featured'
              : campaign.layoutType === 'portrait'
              ? 'portrait'
              : campaign.layoutType === 'square'
              ? 'square'
              : 'standard';

            return (
              <div
                key={campaign.id}
                className={`flex ${colSpanClass}`}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
              >
                <CampaignCard
                  campaign={campaign}
                  variant={variant}
                  onInspect={setSelectedCampaign}
                />
              </div>
            );
          })}
        </div>
      </div>

      <CampaignDetails
        campaign={selectedCampaign}
        onClose={() => setSelectedCampaign(null)}
      />
    </section>
  );
}
