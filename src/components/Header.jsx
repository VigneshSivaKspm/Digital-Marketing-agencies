import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function Header({ activeSection, onOpenMobileMenu, mobileMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 border-b border-[#D9D3C8] ${
        scrolled
          ? 'bg-[#F7F4ED]/95 backdrop-blur-md shadow-[0_4px_24px_-16px_rgba(23,23,23,0.18)]'
          : 'bg-[#F7F4ED]'
      }`}
    >
      <div className="agency-container">
        <div className="flex items-center justify-between h-[72px] lg:h-[82px]">
          {/* Left: Official LEO Logo & LEO Digital Name */}
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF3F32] rounded-[4px]"
            aria-label={`${BRAND_CONFIG.businessName} — Back to top`}
          >
            <BrandLogo size="header" theme="light" />
          </a>

          {/* Centre: Editorial Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-10">
            {BRAND_CONFIG.navigation.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`editorial-link-underline text-[15px] font-medium tracking-[-0.01em] transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF3F32] ${
                    isActive
                      ? 'text-[#C52B20] is-active font-semibold'
                      : 'text-[#242424] hover:text-[#C52B20]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Primary Consultation CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex group items-center justify-center gap-2 min-h-[44px] lg:min-h-[48px] px-5 lg:px-6 rounded-[6px] bg-[#C52B20] text-white text-[14px] lg:text-[15px] font-semibold hover:bg-[#EF3F32] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 arrow-nudge" strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-editorial-menu"
              aria-label="Open navigation menu"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[6px] border border-[#D9D3C8] bg-[#F7F4ED] text-[#171717] hover:bg-[#EAE4D8] transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3F32] cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
