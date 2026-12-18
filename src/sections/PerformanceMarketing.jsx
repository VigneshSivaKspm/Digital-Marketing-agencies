import React from 'react';
import {
  ADVERTISING_OBJECTIVES,
  ILLUSTRATIVE_CAMPAIGN_METRICS,
  SEVEN_DAY_TREND_DATA,
  CHANNEL_COMPARISON_DATA,
  CREATIVE_PERFORMANCE_COMPARISON,
  AUDIENCE_SEGMENTS_ILLUSTRATION,
  METRIC_EXPLANATIONS,
} from '../data/campaignMetrics';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { MetricDisplay } from '../components/MetricDisplay';
import { DemoNotice } from '../components/DemoNotice';
import { AttentionFrame } from '../components/AttentionFrame';

export function PerformanceMarketing() {
  const maxClicks = Math.max(...SEVEN_DAY_TREND_DATA.map((d) => d.clicks));

  return (
    <section
      id="performance"
      className="bg-[#171717] text-[#F7F4ED] agency-section-pad scroll-mt-20"
    >
      <div className="agency-container space-y-14">
        {/* Heading & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Performance Marketing Experience"
              title="Creativity Gets Attention. Strategy Gives It Direction."
              theme="dark"
            />
          </div>
          <div className="lg:col-span-4 space-y-3 text-sm sm:text-base text-[#CFC9BE]">
            <p>
              Effective advertising begins with understanding the business objective, audience,
              message and customer journey.
            </p>
            <p>
              LEO Digital demonstrates an approach that connects creative production with campaign
              planning, performance measurement and ongoing optimisation.
            </p>
          </div>
        </div>

        {/* Advertising Objective Categories */}
        <div className="space-y-4">
          <h3 className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#EF3F32]">
            Advertising Objective Categories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ADVERTISING_OBJECTIVES.map((obj, idx) => (
              <div
                key={obj.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="p-5 rounded-[10px] bg-[#232323] border border-white/10 space-y-2"
              >
                <h4 className="font-display text-lg font-bold text-[#F7F4ED]">{obj.title}</h4>
                <p className="text-sm text-[#BDB8AF] leading-relaxed">{obj.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fictional Campaign Dataset */}
        <AttentionFrame className="bg-[#232323]/60 border border-white/10 rounded-[12px] p-5 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-[#F7F4ED]">
              Illustrative Campaign Metrics
            </h3>
            <DemoNotice text={BRAND_CONFIG.demoNotices.performance} theme="dark" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {ILLUSTRATIVE_CAMPAIGN_METRICS.map((metric) => (
              <MetricDisplay
                key={metric.label}
                label={metric.label}
                value={metric.value}
                note={metric.note}
                theme="dark"
              />
            ))}
          </div>

          {/* 7-Day Trend SVG Chart + Channel & Creative Comparisons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            {/* Original Lightweight SVG 7-Day Illustrative Trend Chart */}
            <div className="lg:col-span-7 bg-[#171717] rounded-[10px] border border-white/10 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#EF3F32]">
                    Seven-Day Illustrative Trend Chart
                  </p>
                  <p className="text-xs text-[#A8A39B]">
                    Sample daily link clicks &amp; demonstration leads (5,000 clicks / 250 leads total)
                  </p>
                </div>
                <span className="font-mono-data text-[10px] px-2 py-1 rounded-[4px] bg-white/5 text-[#CFC9BE]">
                  SVG Static Chart
                </span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 560 210"
                  role="img"
                  aria-label="Seven-day illustrative link clicks trend bar chart"
                  className="w-full min-w-[320px] h-auto"
                >
                  {[0, 0.5, 1].map((tick) => {
                    const y = 165 - tick * 125;
                    return (
                      <line
                        key={tick}
                        x1="20"
                        y1={y}
                        x2="540"
                        y2={y}
                        stroke="rgba(255,255,255,0.1)"
                        strokeDasharray="3 3"
                      />
                    );
                  })}
                  {SEVEN_DAY_TREND_DATA.map((d, i) => {
                    const barHeight = Math.round((d.clicks / maxClicks) * 125);
                    const x = 36 + i * 72;
                    const y = 165 - barHeight;
                    return (
                      <g key={d.day}>
                        <rect
                          x={x}
                          y={y}
                          width="36"
                          height={barHeight}
                          rx="4"
                          fill={i === 4 ? '#EF3F32' : '#2455E6'}
                        />
                        <text
                          x={x + 18}
                          y={y - 6}
                          textAnchor="middle"
                          fill="#F7F4ED"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {d.clicks}
                        </text>
                        <text
                          x={x + 18}
                          y="186"
                          textAnchor="middle"
                          fill="#A8A39B"
                          fontSize="11"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {d.day}
                        </text>
                        <text
                          x={x + 18}
                          y="202"
                          textAnchor="middle"
                          fill="#EF3F32"
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {d.leads}L
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Channel Comparison + Creative Comparison + Audience Segments */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#171717] rounded-[10px] border border-white/10 p-5 space-y-3">
                <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
                  Channel Comparison (Fictional Data)
                </p>
                {CHANNEL_COMPARISON_DATA.map((ch) => (
                  <div key={ch.channel} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#F7F4ED]">{ch.channel}</span>
                      <span className="font-mono-data text-[#BDB8AF]">
                        {ch.spend} · {ch.leads} leads ({ch.cpl})
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#EF3F32]"
                        style={{ width: `${ch.sharePercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#171717] rounded-[10px] border border-white/10 p-5 space-y-3">
                <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#EF3F32]">
                  Creative Performance Comparison (Demo)
                </p>
                {CREATIVE_PERFORMANCE_COMPARISON.map((cr) => (
                  <div key={cr.variant} className="flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="text-[#F7F4ED] font-medium">{cr.variant}</p>
                      <p className="text-[#9E9990]">{cr.format}</p>
                    </div>
                    <span className="font-mono-data text-sm font-semibold text-[#FFE5DB]">
                      {cr.ctr} CTR
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-[#171717] rounded-[10px] border border-white/10 p-5 space-y-2.5">
                <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#BDB8AF]">
                  Audience Segmentation Illustration
                </p>
                {AUDIENCE_SEGMENTS_ILLUSTRATION.map((seg) => (
                  <div key={seg.segment} className="flex items-center justify-between text-xs">
                    <span className="text-[#CFC9BE]">{seg.segment}</span>
                    <span className="font-mono-data text-[#F7F4ED]">{seg.share}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AttentionFrame>

        {/* Concise Metric Explanations & Responsible Interpretation */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-[#F7F4ED]">
              Understanding Marketing Metrics
            </h3>
            <p className="text-xs text-[#BDB8AF]">
              Metrics must be interpreted according to campaign objectives, attribution methodology
              and data quality. Outcomes are never guaranteed.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {METRIC_EXPLANATIONS.map((m) => (
              <div
                key={m.term}
                className="p-4 rounded-[8px] bg-[#232323]/70 border border-white/10 space-y-1.5"
              >
                <p className="font-mono-data text-xs font-semibold text-[#EF3F32]">{m.term}</p>
                <p className="text-xs text-[#CFC9BE] leading-relaxed">{m.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
