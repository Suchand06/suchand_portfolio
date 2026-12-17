import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Marquee } from './ui/Marquee';

// From the footer tagline: "Building, Learning, and Solving."
const TAGLINE_WORDS = ['Building', 'Learning', 'Solving'];

const Square: React.FC = () => (
  <span aria-hidden="true" className="mx-6 inline-block h-[0.32em] w-[0.32em] shrink-0 bg-current sm:mx-9" />
);

/**
 * Black ticker band between the hero and the content: the rotating titles in
 * giant type (alternating solid / outlined), over a slow mono tagline row.
 */
export const Ticker: React.FC = () => (
  <div aria-hidden="true" className="theme-dark relative z-10 select-none border-y-2 border-ink">
    <div className="border-b border-(--line) py-4 sm:py-6">
      <Marquee
        duration={40}
        items={PERSONAL_INFO.rotatingTitles.map((title, i) => (
          <span
            key={title}
            className={`font-display text-[clamp(2.4rem,6vw,5rem)] ${i % 2 ? 'text-outline' : ''}`}
            style={{ '--stroke-w': '1.5px' } as React.CSSProperties}
          >
            {title}
          </span>
        ))}
        separator={<Square />}
      />
    </div>
    <div className="py-3 text-ash">
      <Marquee
        direction="right"
        duration={48}
        repeat={6}
        items={TAGLINE_WORDS.map((word) => (
          <span key={word} className="label-mono">
            {word}
          </span>
        ))}
        separator={<span className="label-mono mx-6 opacity-60">/</span>}
      />
    </div>
  </div>
);
