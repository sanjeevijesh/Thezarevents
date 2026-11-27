import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl space-y-3 ${alignClass}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${
            light ? 'text-[#D4A33D]' : 'text-[#9E741E]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif font-bold leading-tight ${
          light ? 'text-[#F8F5EF]' : 'text-[#65000B]'
        }`}
        style={{ fontSize: 'clamp(1.85rem, 3.2vw, 3rem)' }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? 'text-[#F8F5EF]/85' : 'text-[#57534E]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
