import React from 'react';

interface A2LogoProps {
  compact?: boolean;
}

/**
 * Official A² Technologies logo from the brand guide's vector artwork (public/brand).
 * The guide forbids recolouring or stretching, so the files are used as supplied.
 * The reversed variant is shown in dark mode.
 */
export const A2Logo: React.FC<A2LogoProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <img
        src="/brand/mark-colour.svg"
        alt="A² Technologies"
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 select-none"
      />
    );
  }

  return (
    <div className="inline-flex items-center select-none">
      <img
        src="/brand/logo-full-colour.svg"
        alt="A² Technologies — Artificial Augment"
        height={44}
        className="h-11 w-auto dark:hidden"
      />
      <img
        src="/brand/logo-full-reversed.svg"
        alt="A² Technologies — Artificial Augment"
        height={44}
        className="hidden h-11 w-auto dark:block"
      />
    </div>
  );
};
