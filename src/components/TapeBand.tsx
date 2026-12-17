import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Marquee } from './ui/Marquee';

const Star: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={`mx-5 h-[0.7em] w-[0.7em] shrink-0 sm:mx-7 ${className}`} aria-hidden="true">
    <path d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z" fill="currentColor" />
  </svg>
);

// From the footer tagline: "Building, Learning, and Solving."
const TAGLINE_WORDS = ['Building', 'Learning', 'Solving'];

/** Two crossing strips of caution tape slapped across the section seam. */
export const TapeBand: React.FC = () => (
  <div aria-hidden="true" className="relative z-30 -mb-14 -mt-12 h-48 overflow-hidden sm:h-56">
    {/* back tape */}
    <div className="absolute left-[-6%] top-1/2 w-[112%] -translate-y-1/2 rotate-[3deg] border-y-[3px] border-ink bg-paint-pink text-ink">
      <Marquee
        direction="right"
        duration={38}
        repeat={4}
        items={TAGLINE_WORDS.map((w) => (
          <span key={w} className="font-poster py-2.5 text-3xl sm:text-4xl">
            {w}
          </span>
        ))}
        separator={<Star />}
      />
    </div>

    {/* front tape */}
    <div className="absolute left-[-6%] top-1/2 w-[112%] -translate-y-1/2 -rotate-[3.5deg] border-y-[3px] border-ink bg-paint-yellow text-ink shadow-[0_8px_0_0_rgb(0_0_0/0.18)]">
      <div className="caution-stripes h-2.5 border-b-2 border-ink" />
      <Marquee
        duration={30}
        items={PERSONAL_INFO.rotatingTitles.map((title) => (
          <span key={title} className="font-poster py-3 text-4xl sm:text-5xl">
            {title}
          </span>
        ))}
        separator={<Star className="text-paint-pink [filter:drop-shadow(1.5px_1.5px_0_var(--color-ink))]" />}
      />
      <div className="caution-stripes h-2.5 border-t-2 border-ink" />
    </div>
  </div>
);
