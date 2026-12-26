import React from 'react';

interface A2LogoProps {
  compact?: boolean;
}

/**
 * Official A² Technologies mark (open bracket around "A" with orange arrow)
 * paired with "A² TemplateHub" wordmark and "ARTIFICIAL AUGMENT" tagline.
 */
export const A2Logo: React.FC<A2LogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Open bracket */}
        <path
          d="M44 12H16C12.6863 12 10 14.6863 10 18V46C10 49.3137 12.6863 52 16 52H48C51.3137 52 54 49.3137 54 46V31"
          className="stroke-[#1B1934] dark:stroke-[#F6F3EC]"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Letter A */}
        <path
          d="M21 43L31 20L41 43M24.5 36.5H37.5"
          className="stroke-[#1B1934] dark:stroke-[#F6F3EC]"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Augment Orange Arrow breaking out top-right */}
        <path
          d="M43 22L51 11L59 22"
          stroke="#FF5F2E"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M54 25V30"
          stroke="#FF5F2E"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="leading-none">
        <div className="font-display text-lg sm:text-xl tracking-tight text-[#1B1934] dark:text-[#F6F3EC]">
          <span className="font-extrabold">A</span>
          <sup className="font-extrabold text-[#FF5F2E] text-xs ml-0.5 mr-1.5">2</sup>
          <span className="font-normal">TemplateHub</span>
        </div>
        {!compact && (
          <div className="font-mono text-[9px] tracking-[0.32em] uppercase text-[#5F5C72] dark:text-[#C9C6D8] mt-1">
            ARTIFICIAL AUGMENT
          </div>
        )}
      </div>
    </div>
  );
};
