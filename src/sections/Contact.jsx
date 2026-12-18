import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from '../components/BrandLogo';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { Button } from '../components/Button';

const INDUSTRY_OPTIONS = [
  'Retail & Showrooms',
  'Restaurants & Cafés',
  'Real Estate & Construction',
  'Healthcare Services',
  'Education Institutions',
  'E-Commerce Brands',
  'Travel & Hospitality',
  'Fitness & Wellness',
  'Technology & B2B',
  'Local Service Business',
];

const SERVICE_OPTIONS = [
  'Social Media Management',
  'Performance Marketing',
  'SEO',
  'Branding',
  'Graphic Design',
  'Video Marketing',
  'Content Marketing',
  'Lead Generation',
  'Local Marketing',
  'E-Commerce Marketing',
  'Landing Page Design',
  'Complete Digital Marketing Strategy',
];

const OBJECTIVE_OPTIONS = [
  'Brand Awareness',
  'Social Media Growth',
  'Lead Generation',
  'Product Promotion',
  'Local Business Visibility',
  'Website Traffic',
  'Creative Content Production',
  'Brand Identity Development',
  'Search Visibility',
  'General Marketing Strategy',
];

const CHANNEL_OPTIONS = [
  'Instagram & Facebook',
  'LinkedIn & Search',
  'Google Search & Local Maps',
  'YouTube & Short-Form Reels',
  'Multi-Channel Integrated Plan',
];

const BUDGET_OPTIONS = [
  'Below ₹5,000',
  '₹5,000–₹15,000',
  '₹15,000–₹30,000',
  '₹30,000–₹50,000',
  'Above ₹50,000',
  'To Be Discussed',
];

export function Contact() {
  // Strictly non-personal presentation-level selectors only
  const [industry, setIndustry] = useState(INDUSTRY_OPTIONS[0]);
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [objective, setObjective] = useState(OBJECTIVE_OPTIONS[0]);
  const [channel, setChannel] = useState(CHANNEL_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[2]);
  const [previewShown, setPreviewShown] = useState(false);

  const handlePreviewSummary = (e) => {
    e.preventDefault();
    // Never collects, submits, or saves any user data.
    setPreviewShown(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#EAE4D8] text-[#171717] agency-section-pad border-t border-[#D9D3C8] scroll-mt-20"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Agency Identity & Placeholder Information */}
          <div className="lg:col-span-5 space-y-8" data-aos="fade-up">
            <SectionHeading
              eyebrow="Contact & Consultation Preview"
              title="Tell Us Where You Want Your Brand to Go."
              theme="light"
            />

            <div className="bg-white rounded-[12px] border border-[#D9D3C8] p-6 space-y-5">
              <BrandLogo size="contact" theme="light" showTagline />

              <div className="space-y-3.5 pt-3 border-t border-[#D9D3C8] text-sm text-[#242424]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C52B20] mt-1 shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONFIG.contact.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C52B20] shrink-0" aria-hidden="true" />
                  <span className="font-mono-data">{BRAND_CONFIG.contact.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C52B20] shrink-0" aria-hidden="true" />
                  <span className="font-mono-data">{BRAND_CONFIG.contact.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C52B20] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p>{BRAND_CONFIG.contact.hoursWeekday}</p>
                    <p className="text-xs text-[#66645F]">{BRAND_CONFIG.contact.hoursSunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Editorial Location Illustration Placeholder (No Mapping APIs) */}
            <div className="bg-[#F7F4ED] rounded-[12px] border border-[#D9D3C8] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#C52B20]">
                  Studio Location Illustration (Placeholder)
                </span>
                <span className="font-mono-data text-[10px] text-[#66645F]">
                  No Live Map API
                </span>
              </div>
              <svg
                viewBox="0 0 400 170"
                role="img"
                aria-label="Illustrative street grid placeholder for Creative Business Centre, Tamil Nadu"
                className="w-full h-auto rounded-[8px] border border-[#D9D3C8] bg-[#EAE4D8]"
              >
                <path d="M0 48 H400 M0 112 H400 M95 0 V170 M275 0 V170" stroke="#D9D3C8" strokeWidth="6" />
                <path d="M40 155 Q190 95 360 22" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="6 4" />
                <circle cx="195" cy="86" r="14" fill="#EF3F32" />
                <circle cx="195" cy="86" r="5" fill="#F7F4ED" />
                <rect x="216" y="70" width="154" height="32" rx="4" fill="#171717" />
                <text x="226" y="90" fill="#F7F4ED" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Creative Business Centre
                </text>
              </svg>
            </div>
          </div>

          {/* Right Column: Demonstration Marketing Consultation Interface */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <form
              onSubmit={handlePreviewSummary}
              className="bg-white rounded-[14px] border border-[#D9D3C8] p-6 sm:p-8 space-y-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9D3C8] pb-4">
                <div>
                  <p className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#C52B20]">
                    Demonstration marketing consultation
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#171717] mt-1">
                    Interactive Goal &amp; Scope Preview
                  </h3>
                </div>
                <span className="font-mono-data text-[11px] px-2.5 py-1 rounded-[4px] bg-[#EAE4D8] text-[#242424]">
                  Read-Only Personal Fields
                </span>
              </div>

              <DemoNotice text={BRAND_CONFIG.demoNotices.contact} />

              {/* Disabled / Read-Only Personal Information Placeholder Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-full-name"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#66645F] mb-1.5"
                  >
                    Full Name (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    disabled
                    readOnly
                    value="Aravind Kumar (Sample Placeholder)"
                    className="w-full min-h-[44px] px-3.5 rounded-[6px] border border-[#D9D3C8] bg-[#F7F4ED] text-sm text-[#66645F] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-business-name"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#66645F] mb-1.5"
                  >
                    Business Name (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-business-name"
                    type="text"
                    disabled
                    readOnly
                    value="Sample Retail Studio (Placeholder)"
                    className="w-full min-h-[44px] px-3.5 rounded-[6px] border border-[#D9D3C8] bg-[#F7F4ED] text-sm text-[#66645F] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#66645F] mb-1.5"
                  >
                    Mobile Number (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-mobile"
                    type="text"
                    disabled
                    readOnly
                    value="+91 XXXXX XXXXX"
                    className="w-full min-h-[44px] px-3.5 rounded-[6px] border border-[#D9D3C8] bg-[#F7F4ED] font-mono-data text-sm text-[#66645F] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#66645F] mb-1.5"
                  >
                    Business Email (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    disabled
                    readOnly
                    value="hello@example.com"
                    className="w-full min-h-[44px] px-3.5 rounded-[6px] border border-[#D9D3C8] bg-[#F7F4ED] font-mono-data text-sm text-[#66645F] cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Non-Personal Presentation-Level Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#D9D3C8]">
                <div>
                  <label
                    htmlFor="demo-industry"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#242424] mb-1.5"
                  >
                    Industry
                  </label>
                  <select
                    id="demo-industry"
                    value={industry}
                    onChange={(e) => {
                      setIndustry(e.target.value);
                      setPreviewShown(false);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-[6px] border border-[#D9D3C8] bg-white text-sm text-[#171717] focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                  >
                    {INDUSTRY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-service"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#242424] mb-1.5"
                  >
                    Required Marketing Service
                  </label>
                  <select
                    id="demo-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setPreviewShown(false);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-[6px] border border-[#D9D3C8] bg-white text-sm text-[#171717] focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-objective"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#242424] mb-1.5"
                  >
                    Primary Marketing Objective
                  </label>
                  <select
                    id="demo-objective"
                    value={objective}
                    onChange={(e) => {
                      setObjective(e.target.value);
                      setPreviewShown(false);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-[6px] border border-[#D9D3C8] bg-white text-sm text-[#171717] focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                  >
                    {OBJECTIVE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-channels"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#242424] mb-1.5"
                  >
                    Preferred Marketing Channels
                  </label>
                  <select
                    id="demo-channels"
                    value={channel}
                    onChange={(e) => {
                      setChannel(e.target.value);
                      setPreviewShown(false);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-[6px] border border-[#D9D3C8] bg-white text-sm text-[#171717] focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                  >
                    {CHANNEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="demo-budget"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#242424] mb-1.5"
                  >
                    Illustrative Monthly Budget (Category Example Only)
                  </label>
                  <select
                    id="demo-budget"
                    value={budget}
                    onChange={(e) => {
                      setBudget(e.target.value);
                      setPreviewShown(false);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-[6px] border border-[#D9D3C8] bg-white text-sm text-[#171717] focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="demo-notes"
                    className="block font-mono-data text-[11px] uppercase tracking-[0.06em] text-[#66645F] mb-1.5"
                  >
                    Additional Requirements (Read-Only Demo Example)
                  </label>
                  <textarea
                    id="demo-notes"
                    rows={2}
                    disabled
                    readOnly
                    value="Illustrative brief note: Looking to unify social media aesthetics and product launch visuals."
                    className="w-full p-3 rounded-[6px] border border-[#D9D3C8] bg-[#F7F4ED] text-sm text-[#66645F] cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <Button type="submit" variant="primary">
                  Discuss Your Marketing Goals
                </Button>
                <span className="font-mono-data text-[11px] text-[#66645F]">
                  No data is transmitted or stored.
                </span>
              </div>

              {previewShown && (
                <div
                  role="status"
                  className="p-4 rounded-[8px] bg-[#E8EEFF] border border-[#2455E6]/30 space-y-1.5"
                >
                  <p className="font-mono-data text-xs uppercase tracking-[0.08em] text-[#2455E6]">
                    Local Demonstration Preview Only (Not Submitted)
                  </p>
                  <p className="text-sm text-[#171717]">
                    Selected configuration: <strong>{industry}</strong> ·{' '}
                    <strong>{service}</strong> focused on <strong>{objective}</strong> via{' '}
                    <strong>{channel}</strong> ({budget}).
                  </p>
                  <p className="text-xs text-[#66645F]">
                    {BRAND_CONFIG.demoNotices.contact}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
