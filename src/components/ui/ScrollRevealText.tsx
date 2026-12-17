import React, { useMemo, useRef } from 'react';
import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ScrollRevealTextProps {
  text: string;
  /** Phrases (exact substrings of `text`) rendered as inverted highlight blocks. */
  highlights?: string[];
  className?: string;
}

interface WordToken {
  text: string;
  highlight: boolean;
}

function tokenize(text: string, highlights: string[]): WordToken[] {
  const ranges = highlights
    .map((phrase) => {
      const start = text.indexOf(phrase);
      return start === -1 ? null : { start, end: start + phrase.length };
    })
    .filter((r): r is { start: number; end: number } => r !== null);

  const tokens: WordToken[] = [];
  const re = /\S+\s*/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const index = m.index;
    tokens.push({ text: m[0], highlight: ranges.some((r) => index >= r.start && index < r.end) });
  }
  return tokens;
}

const Word: React.FC<{
  token: WordToken;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ token, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className={token.highlight ? 'hl px-0' : undefined}>
      {token.text}
    </motion.span>
  );
};

/**
 * Large statement text whose words light up one by one as it scrolls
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
            <span key={i} className="hl px-0">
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
