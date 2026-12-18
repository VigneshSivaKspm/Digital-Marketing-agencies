import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INSIGHT_ARTICLES } from '../data/articles';
import { SectionHeading } from '../components/SectionHeading';
import { ArticlePreview } from '../components/ArticlePreview';

export function Insights() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section
      id="insights"
      className="bg-[#F7F4ED] text-[#171717] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Marketing Insights"
            title="Ideas Worth Paying Attention To."
            description="Static editorial perspectives on brand building, social media rhythm, local visibility and responsible advertising strategy."
            theme="light"
          />
          <span className="font-mono-data text-xs text-[#66645F]">
            Editorial Demonstration Journal · 06 Articles
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSIGHT_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
              className="group bg-white rounded-[12px] border border-[#D9D3C8] p-6 flex flex-col justify-between space-y-6 hover:border-[#171717] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D9D3C8]">
                  <span className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#C52B20]">
                    {article.category}
                  </span>
                  <span className="font-mono-data text-[11px] text-[#66645F]">
                    {article.number}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#171717] leading-snug group-hover:text-[#C52B20] transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[#66645F] leading-relaxed">{article.summary}</p>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="font-mono-data text-[11px] text-[#66645F]">
                  {article.readTime}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-semibold text-[#171717] hover:text-[#C52B20] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] rounded-[4px]"
                >
                  <span>Read Essay</span>
                  <ArrowUpRight className="w-4 h-4 arrow-nudge" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ArticlePreview
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
