import React, { useState } from 'react';
import { REPORT_TABS, MONTHLY_REPORT_SUMMARY } from '../data/marketingReports';
import { MetricDisplay } from './MetricDisplay';

export function ReportPreview() {
  const [activeTabId, setActiveTabId] = useState(REPORT_TABS[0].id);
  const currentTab = REPORT_TABS.find((t) => t.id === activeTabId) || REPORT_TABS[0];

  return (
    <div className="space-y-8">
      {/* Monthly Channel Summary Table (Responsive) */}
      <div className="bg-white rounded-[12px] border border-[#D9D3C8] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#D9D3C8] bg-[#EAE4D8]/60 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#171717]">
            Demonstration Monthly Campaign Report
          </h3>
          <span className="font-mono-data text-[11px] text-[#C52B20]">
            Separate Fictional Dataset (₹25,000 / 200 Leads / ₹125 CPL)
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#D9D3C8] text-xs font-mono-data uppercase text-[#66645F]">
                <th className="py-3.5 px-5">Channel</th>
                <th className="py-3.5 px-5">Illustrative Spend</th>
                <th className="py-3.5 px-5">Illustrative Leads</th>
                <th className="py-3.5 px-5">Cost Per Lead</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9D3C8] text-sm">
              {MONTHLY_REPORT_SUMMARY.map((row) => (
                <tr
                  key={row.channel}
                  className={row.isTotal ? 'bg-[#F7F4ED] font-semibold' : 'bg-white'}
                >
                  <td className="py-3.5 px-5 text-[#171717]">{row.channel}</td>
                  <td className="py-3.5 px-5 font-mono-data text-[#242424]">{row.spend}</td>
                  <td className="py-3.5 px-5 font-mono-data text-[#242424]">{row.leads}</td>
                  <td className="py-3.5 px-5 font-mono-data text-[#C52B20]">{row.cpl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden divide-y divide-[#D9D3C8]">
          {MONTHLY_REPORT_SUMMARY.map((row) => (
            <div
              key={row.channel}
              className={`p-4 space-y-2 ${row.isTotal ? 'bg-[#F7F4ED]' : 'bg-white'}`}
            >
              <p className="font-display font-bold text-[#171717]">{row.channel}</p>
              <div className="grid grid-cols-3 gap-2 font-mono-data text-xs">
                <div>
                  <span className="text-[#66645F] block text-[10px]">Spend</span>
                  <span>{row.spend}</span>
                </div>
                <div>
                  <span className="text-[#66645F] block text-[10px]">Leads</span>
                  <span>{row.leads}</span>
                </div>
                <div>
                  <span className="text-[#66645F] block text-[10px]">CPL</span>
                  <span className="text-[#C52B20]">{row.cpl}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Report Tabs */}
      <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 sm:p-7 space-y-6">
        <div
          role="tablist"
          aria-label="Static marketing report modules"
          className="flex flex-wrap gap-2 border-b border-[#D9D3C8] pb-4"
        >
          {REPORT_TABS.map((tab) => {
            const isActive = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTabId(tab.id)}
                className={`min-h-[44px] px-4 py-2 rounded-[6px] text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EF3F32] ${
                  isActive
                    ? 'bg-[#171717] text-[#F7F4ED] font-semibold'
                    : 'bg-[#F7F4ED] text-[#242424] hover:bg-[#EAE4D8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" aria-label={currentTab.label} className="space-y-6">
          <div className="space-y-2">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#171717]">
              {currentTab.headline}
            </h4>
            <p className="text-[15px] text-[#66645F] max-w-3xl">{currentTab.summary}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {currentTab.kpis.map((kpi) => (
              <MetricDisplay
                key={kpi.label}
                label={kpi.label}
                value={kpi.value}
                theme="light"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-[#F7F4ED] rounded-[10px] border border-[#D9D3C8] p-5 space-y-3.5">
              <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
                Illustrative Distribution Breakdown
              </p>
              <div className="space-y-3">
                {currentTab.trafficSources.map((src) => (
                  <div key={src.source} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#242424] font-medium">{src.source}</span>
                      <span className="font-mono-data text-xs font-semibold text-[#171717]">
                        {src.percent}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#D9D3C8] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#2455E6] transition-all duration-500"
                        style={{ width: `${src.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#E8EEFF] rounded-[10px] border border-[#2455E6]/20 p-5 space-y-2.5">
              <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
                Sample Agency Observation
              </p>
              <p className="text-[15px] text-[#171717] leading-relaxed">
                {currentTab.recommendation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
