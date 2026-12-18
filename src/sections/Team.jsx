import React from 'react';
import { TEAM_PROFILES } from '../data/team';
import { BRAND_CONFIG } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

function IllustrativePortrait({ initials, palette }) {
  return (
    <div
      className="relative aspect-[4/4.2] w-full rounded-[10px] overflow-hidden border border-[#D9D3C8] flex items-center justify-center"
      style={{ backgroundColor: palette.bg }}
      role="img"
      aria-label={`Illustrative editorial monogram portrait for ${initials}`}
    >
      <svg
        viewBox="0 0 240 250"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Minimalist Editorial Monoline Geometric Portrait Illustration */}
        <circle cx="120" cy="96" r="40" fill="none" stroke={palette.accent} strokeWidth="2.5" />
        <path
          d="M52 222 C52 172, 82 148, 120 148 C158 148, 188 172, 188 222"
          fill="none"
          stroke={palette.ink}
          strokeWidth="2.5"
        />
        <line x1="28" y1="36" x2="54" y2="36" stroke={palette.accent} strokeWidth="2" />
        <line x1="186" y1="214" x2="212" y2="214" stroke={palette.accent} strokeWidth="2" />
      </svg>
      <span
        className="absolute bottom-3.5 left-4 font-mono-data text-xs font-semibold tracking-[0.1em]"
        style={{ color: palette.ink }}
      >
        {initials} · ILLUSTRATIVE PROFILE
      </span>
    </div>
  );
}

export function Team() {
  return (
    <section
      id="team"
      className="bg-[#EAE4D8] text-[#171717] agency-section-pad border-y border-[#D9D3C8] scroll-mt-20"
    >
      <div className="agency-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Creative Agency Team"
            title="Different Talents. One Creative Direction."
            description="Six core agency disciplines demonstrating how creative direction, strategy, performance advertising and production collaborate."
            theme="light"
          />
          <DemoNotice text={BRAND_CONFIG.demoNotices.team} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_PROFILES.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 70}
              className="bg-white rounded-[12px] border border-[#D9D3C8] p-5 space-y-4"
            >
              <IllustrativePortrait initials={member.initials} palette={member.palette} />
              <div className="space-y-1.5">
                <p className="font-mono-data text-[11px] uppercase tracking-[0.08em] text-[#C52B20]">
                  {member.role}
                </p>
                <h3 className="font-display text-xl font-bold text-[#171717]">{member.name}</h3>
                <p className="text-sm text-[#66645F] leading-relaxed">{member.summary}</p>
                <p className="font-mono-data text-[11px] text-[#2455E6] pt-1">
                  Focus: {member.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
