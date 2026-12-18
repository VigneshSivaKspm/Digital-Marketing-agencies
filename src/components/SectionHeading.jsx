import React from 'react';

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'light',
  align = 'left',
  className = '',
}) {
  const titleColor =
    theme === 'dark'
      ? 'text-[#F7F4ED]'
      : theme === 'red'
      ? 'text-[#F7F4ED]'
      : 'text-[#171717]';

  const eyebrowColor =
    theme === 'dark'
      ? 'text-[#EF3F32]'
      : theme === 'red'
      ? 'text-[#FFE5DB]'
      : 'text-[#C52B20]';

  const descColor =
    theme === 'dark'
      ? 'text-[#BDB8AF]'
      : theme === 'red'
      ? 'text-[#FFE5DB]/90'
      : 'text-[#66645F]';

  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';

  return (
    <div className={`flex flex-col ${alignClasses} max-w-4xl ${className}`}>
      {eyebrow && (
        <span
          className={`font-mono-data text-[12px] md:text-[13px] uppercase tracking-[0.12em] font-medium mb-3.5 inline-flex items-center gap-2.5 ${eyebrowColor}`}
        >
          <span className="w-5 h-[1.5px] bg-current inline-block" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className={`text-section-heading ${titleColor}`}>{title}</h2>
      {description && (
        <p className={`mt-4 md:mt-5 text-[16px] md:text-[18px] leading-relaxed max-w-2xl ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
