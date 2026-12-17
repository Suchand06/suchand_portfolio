import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrainCircuit, Database, Layout, Server, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { filterSkillCategories } from '../utils/portfolioLogic';
import { PaintColor, accentStyle, paintVar } from '../lib/paint';
import { DripEdge } from './street/DripEdge';
import { SprayBlob } from './street/SprayBlob';
import { Marquee } from './ui/Marquee';
import { GraffitiWord, SectionHeading } from './ui/SectionHeading';

const CATEGORY_STYLE: Record<string, { color: PaintColor; icon: React.ElementType; short: string }> = {
  languages: { color: 'yellow', icon: Terminal, short: 'Languages' },
  frontend: { color: 'pink', icon: Layout, short: 'Frontend' },
  backend: { color: 'blue', icon: Server, short: 'Backend' },
  databases: { color: 'lime', icon: Database, short: 'Databases' },
  'ai-ml': { color: 'orange', icon: BrainCircuit, short: 'AI / ML' },
  tools: { color: 'violet', icon: Wrench, short: 'Tools' },
};

const MONOGRAMS: Record<string, string> = {
  'C++': 'C++',
  C: 'C',
  Python: 'PY',
  Java: 'JV',
  JavaScript: 'JS',
  SQL: 'SQL',
  'React.js': 'RE',
  HTML: 'HTML',
  CSS: 'CSS',
  'Tailwind CSS': 'TW',
  Vite: 'VT',
  'Node.js': 'NODE',
  'Express.js': 'EXP',
  FastAPI: 'API',
  'REST APIs': 'REST',
  MySQL: 'MY',
  MongoDB: 'MGO',
  Supabase: 'SB',
  SQLite: 'LITE',
  'Large Language Models (LLMs)': 'LLM',
  'AI Agents': 'AGT',
  Embeddings: 'VEC',
  Pandas: 'PD',
  NumPy: 'NP',
  Git: 'GIT',
  GitHub: 'GH',
  Postman: 'PM',
  Mongoose: 'ODM',
};

const monogram = (name: string) => MONOGRAMS[name] ?? name.slice(0, 3).toUpperCase();

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((c) =>
  c.skills.map((s) => ({ name: s.name.replace(' (LLMs)', ''), color: CATEGORY_STYLE[c.id]?.color ?? 'pink' }))
);
const ROW_A = ALL_SKILLS.filter((_, i) => i % 2 === 0);
const ROW_B = ALL_SKILLS.filter((_, i) => i % 2 === 1);

const MarqueeWord: React.FC<{ name: string; color: PaintColor; outlined: boolean }> = ({ name, color, outlined }) => (
  <span
    className={`font-poster px-5 text-[clamp(3rem,8vw,6.5rem)] leading-[1.05] ${outlined ? 'text-outline' : ''}`}
    style={
      outlined
        ? ({ '--stroke-c': paintVar(color), '--stroke-w': '2px' } as React.CSSProperties)
        : { color: paintVar(color) }
    }
  >
    {name}
  </span>
);

export const SkillsSection: React.FC = () => {
  const [selected, setSelected] = useState<string>('all');
  const visible = filterSkillCategories(SKILL_CATEGORIES, selected);

  const filterButtons = [
    { id: 'all', label: `All (${SKILL_CATEGORIES.length})`, color: 'yellow' as PaintColor },
    ...SKILL_CATEGORIES.map((c) => ({
      id: c.id,
      label: CATEGORY_STYLE[c.id]?.short ?? c.title,
      color: CATEGORY_STYLE[c.id]?.color ?? ('pink' as PaintColor),
    })),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative z-10 bg-asphalt pb-32 pt-16 text-paper sm:pb-40 sm:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-bricks-light absolute inset-0" />
        <div className="bg-grain absolute inset-0 opacity-[0.07] mix-blend-screen" />
        <SprayBlob color="lime" seed={61} className="absolute -left-40 top-[40%] w-[40vw] max-w-[520px] opacity-20" />
        <SprayBlob color="pink" seed={67} className="absolute -right-32 bottom-20 w-[36vw] max-w-[480px] opacity-20" />
      </div>

      {/* Giant skill tickers */}
      <div className="relative -rotate-2 space-y-1 border-y-2 border-paper/10 py-4">
        <Marquee
          duration={60}
          items={ROW_A.map((s, i) => (
            <MarqueeWord key={s.name} name={s.name} color={s.color} outlined={i % 2 === 1} />
          ))}
          separator={<span className="font-tag px-2 text-4xl text-paper/30">*</span>}
        />
        <Marquee
          duration={70}
          direction="right"
          items={ROW_B.map((s, i) => (
            <MarqueeWord key={s.name} name={s.name} color={s.color} outlined={i % 2 === 0} />
          ))}
          separator={<span className="font-tag px-2 text-4xl text-paper/30">*</span>}
        />
      </div>

      <div className="relative mx-auto mt-20 max-w-[1320px] px-5 sm:mt-28 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          label="Technical arsenal"
          color="lime"
          tone="dark"
          titleId="skills-title"
          title={
            <>
              Technologies I <GraffitiWord fill="lime" shadow="blue">work with</GraffitiWord>
            </>
          }
          description="Organized across systems languages, modern web frameworks, backend APIs, relational and document stores, and applied AI stacks."
        />

        {/* Filter */}
        <div
          role="group"
          aria-label="Filter skill categories"
          className="mt-12 inline-flex flex-wrap gap-1.5 border-2 border-ink bg-paper p-1.5 shadow-[6px_6px_0_0_var(--color-paint-lime)]"
        >
          {filterButtons.map((btn) => {
            const isSelected = selected === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(btn.id)}
                className={`label-mono relative px-3 py-2 transition-colors ${
                  isSelected ? 'text-(--accent-on)' : 'text-ink hover:bg-ink/[0.07]'
                }`}
                style={accentStyle(btn.color)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 border-2 border-ink bg-(--accent)"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category cards */}
        <motion.ul layout className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((category) => {
              const style = CATEGORY_STYLE[category.id] ?? { color: 'pink' as PaintColor, icon: Wrench, short: '' };
              const Icon = style.icon;
              return (
                <motion.li
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col border-2 border-(--accent) bg-asphalt-2 shadow-[8px_8px_0_0_var(--accent)]"
                  style={accentStyle(style.color)}
                >
                  <div className="flex items-start justify-between gap-4 border-b-2 border-ink bg-(--accent) p-5 text-(--accent-on)">
                    <div>
                      <p className="label-mono opacity-75">
                        {String(category.skills.length).padStart(2, '0')} tools
                      </p>
                      <h3 className="font-poster mt-1 text-3xl">{category.title}</h3>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-ink bg-paper text-ink shadow-hard-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="px-5 pt-4 text-sm leading-relaxed text-paper/70">{category.description}</p>
                  <ul className="space-y-1 p-3">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="group flex items-center gap-3 border-2 border-transparent p-2 transition-colors hover:border-(--accent) hover:bg-paper/[0.04]"
                      >
                        <span className="grid h-10 w-12 shrink-0 place-items-center border-2 border-(--accent) font-mono text-[10px] font-bold text-paper transition-colors group-hover:bg-(--accent) group-hover:text-(--accent-on)">
                          {monogram(skill.name)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-bold text-paper">{skill.name}</span>
                          <span className="block text-xs leading-snug text-paper/60">{skill.context}</span>
                        </span>
                        <span className="hidden shrink-0 font-mono text-[10px] text-paper/45 sm:block">
                          {skill.codeTag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>

      <DripEdge color="#151515" seed={71} count={14} maxLength={100} />
    </section>
  );
};
