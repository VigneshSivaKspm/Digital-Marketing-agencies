import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  theme = 'light',
  icon = 'arrow-right',
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[6px] font-semibold text-[15px] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF3F32] cursor-pointer';

  const variants = {
    primary:
      'bg-[#C52B20] text-white hover:bg-[#EF3F32] shadow-sm hover:shadow-md',
    secondary:
      theme === 'dark'
        ? 'bg-transparent text-[#F7F4ED] border border-white/25 hover:border-[#F7F4ED] hover:bg-white/5'
        : 'bg-transparent text-[#171717] border border-[#242424]/25 hover:border-[#171717] hover:bg-[#EAE4D8]/60',
    ivory:
      'bg-[#F7F4ED] text-[#171717] hover:bg-white shadow-sm',
    outlineRed:
      'bg-transparent text-[#C52B20] border border-[#C52B20]/40 hover:bg-[#C52B20] hover:text-white',
  };

  const IconComp =
    icon === 'arrow-up-right' ? (
      <ArrowUpRight className="w-4 h-4 shrink-0 arrow-nudge" strokeWidth={2} aria-hidden="true" />
    ) : icon === 'none' ? null : (
      <ArrowRight className="w-4 h-4 shrink-0 arrow-slide" strokeWidth={2} aria-hidden="true" />
    );

  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        <span>{children}</span>
        {IconComp}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      <span>{children}</span>
      {IconComp}
    </button>
  );
}
