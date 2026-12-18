import React from 'react';

export function PortfolioFilter({ categories, activeCategory, onSelect }) {
  return (
    <div
      role="tablist"
      aria-label="Filter creative campaigns by category"
      className="flex flex-wrap gap-2 sm:gap-2.5"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`min-h-[44px] px-4 py-2 rounded-[6px] text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF3F32] ${
              isActive
                ? 'bg-[#EF3F32] text-white font-semibold shadow-xs'
                : 'bg-[#232323] text-[#CFC9BE] border border-white/15 hover:border-white/40 hover:text-white'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
