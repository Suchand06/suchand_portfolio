import React, { useMemo, useRef } from 'react';
import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PaintColor } from '../../lib/paint';

interface Highlight {
  phrase: string;
  color: PaintColor;
}

interface ScrollRevealTextProps {
  text: string;
  highlights?: Highlight[];
  className?: string;
}

interface WordToken {
  text: string;
  highlight?: PaintColor;
}

function tokenize(text: string, highlights: Highlight[]): WordToken[] {
  const ranges = highlights
    .map((h) => {
      const start = text.indexOf(h.phrase);
      return start === -1 ? null : { start, end: start + h.phrase.length, color: h.color };
    })
    .filter((r): r is { start: number; end: number; color: PaintColor } => r !== null);

  const tokens: WordToken[] = [];
  const re = /\S+\s*/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const range = ranges.find((r) => m!.index >= r.start && m!.index < r.end);
    tokens.push({ text: m[0], highlight: range?.color });
  }
  return tokens;
}

const Word: React.FC<{
  token: WordToken;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ token, progress, range }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span
      style={{ opacity, ...(token.highlight ? { ['--hl' as string]: `var(--color-paint-${token.highlight})` } : {}) }}
      className={token.highlight ? 'marker-hl' : undefined}
    >
      {token.text}
    </motion.span>
  );
};

/**
 * Large statement text whose words "light up" one by one as it scrolls
 * through the viewport. Fully visible for reduced-motion users.
 */
export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({
  text,
  highlights = [],
  className = '',
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const tokens = useMemo(() => tokenize(text, highlights), [text, highlights]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 55%'] });

  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {tokens.map((t, i) =>
          t.highlight ? (
            <span
              key={i}
              className="marker-hl"
              style={{ ['--hl' as string]: `var(--color-paint-${t.highlight})` }}
            >
              {t.text}
            </span>
          ) : (
            <React.Fragment key={i}>{t.text}</React.Fragment>
          )
        )}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {tokens.map((token, i) => (
        <Word
          key={i}
          token={token}
          progress={scrollYProgress}
          range={[i / tokens.length, Math.min(1, (i + 1.5) / tokens.length)]}
        />
      ))}
    </p>
  );
};
