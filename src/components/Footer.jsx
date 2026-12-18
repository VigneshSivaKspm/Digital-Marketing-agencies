import React from 'react';
import { ArrowUp, Instagram, Linkedin, Youtube, Share2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { DeveloperCredit } from './DeveloperCredit';

export function Footer() {
  return (
    <footer className="bg-[#101010] text-[#F7F4ED] border-t border-white/10">
      {/* Large Editorial Footer Statement */}
      <div className="agency-container pt-14 pb-10 lg:pt-20 lg:pb-14 border-b border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="text-editorial-statement text-[#F7F4ED] uppercase tracking-[-0.03em]">
            GOOD IDEAS.
            <br />
            <span className="text-[#EF3F32]">BETTER IMPACT.</span>
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start md:self-end min-h-[44px] px-4 rounded-[6px] border border-white/20 text-sm font-mono-data text-[#CFC9BE] hover:text-white hover:border-white transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3F32]"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>

      {/* 5-Column Footer Grid */}
      <div className="agency-container py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 — Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo size="footer" theme="dark" showTagline />
            <p className="text-sm text-[#BDB8AF] leading-relaxed max-w-sm">
              Explore strategy-led creativity, social media marketing, performance advertising,
              branding and digital growth concepts through a professional creative agency
              demonstration experience.
            </p>
          </div>

          {/* Column 2 — Marketing Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#EF3F32]">
              Marketing Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC9BE]">
              <li><a href="#services" className="hover:text-white transition-colors">Social Media Marketing</a></li>
              <li><a href="#performance" className="hover:text-white transition-colors">Performance Marketing</a></li>
              <li><a href="#seo" className="hover:text-white transition-colors">Search Engine Optimisation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Lead Generation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Local Marketing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">E-Commerce Marketing</a></li>
            </ul>
          </div>

          {/* Column 3 — Creative Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#EF3F32]">
              Creative Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC9BE]">
              <li><a href="#branding" className="hover:text-white transition-colors">Brand Strategy</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Graphic Design</a></li>
              <li><a href="#social-studio" className="hover:text-white transition-colors">Content Marketing</a></li>
              <li><a href="#video" className="hover:text-white transition-colors">Video Production</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Campaign Artwork</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Landing Page Design</a></li>
            </ul>
          </div>

          {/* Column 4 — Agency */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#EF3F32]">
              Agency
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC9BE]">
              <li><a href="#work" className="hover:text-white transition-colors">Our Work</a></li>
              <li><a href="#industries" className="hover:text-white transition-colors">Industries</a></li>
              <li><a href="#strategy" className="hover:text-white transition-colors">Marketing Strategy</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#insights" className="hover:text-white transition-colors">Insights</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 5 — Contact */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-data text-xs uppercase tracking-[0.1em] text-[#EF3F32]">
              Contact (Demo)
            </h3>
            <div className="space-y-2 text-sm text-[#CFC9BE]">
              <p>{BRAND_CONFIG.contact.address}</p>
              <p className="font-mono-data text-xs">{BRAND_CONFIG.contact.phone}</p>
              <p className="font-mono-data text-xs">{BRAND_CONFIG.contact.email}</p>
              <p className="text-xs text-[#9E9990]">{BRAND_CONFIG.contact.hoursWeekday}</p>
              <p className="text-xs text-[#9E9990]">{BRAND_CONFIG.contact.hoursSunday}</p>
            </div>
            <div className="pt-2">
              <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#9E9990] mb-2">
                Demo Social Placeholders
              </p>
              <div className="flex items-center gap-2">
                {[
                  { Icon: Instagram, label: 'Instagram demonstration placeholder' },
                  { Icon: Linkedin, label: 'LinkedIn demonstration placeholder' },
                  { Icon: Youtube, label: 'YouTube demonstration placeholder' },
                  { Icon: Share2, label: 'Social share demonstration placeholder' },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    role="img"
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 rounded-[6px] border border-white/15 bg-white/[0.03] inline-flex items-center justify-center text-[#BDB8AF]"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom & Demonstration Notice */}
      <div className="border-t border-white/10">
        <div className="agency-container py-6 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[#9E9990]">
            <p>Copyright &copy; {BRAND_CONFIG.businessName}. Demonstration portfolio showcase.</p>
            <div className="flex flex-wrap items-center gap-5">
              <span className="text-[#BDB8AF]">Privacy Policy (Demonstration Placeholder)</span>
              <span className="text-[#BDB8AF]">Terms &amp; Conditions (Demonstration Placeholder)</span>
            </div>
          </div>
          <p className="text-xs text-[#9E9990] leading-relaxed">
            {BRAND_CONFIG.demoNotices.general}
          </p>
        </div>
      </div>

      {/* Mandatory Legendary One Developer Attribution — Absolute Bottom */}
      <DeveloperCredit />
    </footer>
  );
}
