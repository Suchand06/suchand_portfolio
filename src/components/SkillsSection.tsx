import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrainCircuit, Database, Layout, Server, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { filterSkillCategories } from '../utils/portfolioLogic';
import { Marquee } from './ui/Marquee';
import { OutlineWord, SectionHeading } from './ui/SectionHeading';

const CATEGORY_STYLE: Record<string, { icon: React.ElementType; short: string }> = {
  languages: { icon: Terminal, short: 'Languages' },
  frontend: { icon: Layout, short: 'Frontend' },
  backend: { icon: Server, short: 'Backend' },
  databases: { icon: Database, short: 'Databases' },
  'ai-ml': { icon: BrainCircuit, short: 'AI / ML' },
  tools: { icon: Wrench, short: 'Tools' },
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

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name.replace(' (LLMs)', '')));
const ROW_A = ALL_SKILLS.filter((_, i) => i % 2 === 0);
const ROW_B = ALL_SKILLS.filter((_, i) => i % 2 === 1);

const MarqueeWord: React.FC<{ name: string; outlined: boolean }> = ({ name, outlined }) => (
  <span
    className={`font-display px-5 text-[clamp(3rem,8vw,6.5rem)] leading-[1.05] ${outlined ? 'text-outline' : 'text-paper'}`}
    style={outlined ? ({ '--stroke-w': '1.5px' } as React.CSSProperties) : undefined}
  >
    {name}
  </span>
);

const Dot: React.FC = () => <span aria-hidden="true" className="mx-3 h-2.5 w-2.5 shrink-0 bg-paper/40" />;

export const SkillsSection: React.FC = () => {
  const [selected, setSelected] = useState<string>('all');
  const visible = filterSkillCategories(SKILL_CATEGORIES, selected);

  const filterButtons = [
    { id: 'all', label: `All (${SKILL_CATEGORIES.length})` },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: CATEGORY_STYLE[c.id]?.short ?? c.title })),
  ];

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="theme-dark relative pb-32 pt-16 sm:pb-40 sm:pt-20"
    >
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />

      {/* Giant skill tickers */}
      <div className="relative space-y-1 border-y border-(--line) py-4">
        <Marquee
          duration={60}
          items={ROW_A.map((name, i) => <MarqueeWord key={name} name={name} outlined={i % 2 === 1} />)}
          separator={<Dot />}
        />
        <Marquee
          duration={70}
          direction="right"
          items={ROW_B.map((name, i) => <MarqueeWord key={name} name={name} outlined={i % 2 === 0} />)}
          separator={<Dot />}
        />
      </div>

      <div className="relative mx-auto mt-20 max-w-[1320px] px-5 sm:mt-28 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          label="Technical arsenal"
          tone="dark"
          titleId="skills-title"
          title={
            <>
              Technologies I <OutlineWord>work with</OutlineWord>
            </>
          }
          description="Organized across systems languages, modern web frameworks, backend APIs, relational and document stores, and applied AI stacks."
        />

        {/* Filter */}
        <div
          role="group"
          aria-label="Filter skill categories"
          className="mt-12 inline-flex flex-wrap gap-1 border border-paper/30 p-1"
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
                  isSelected ? 'text-ink' : 'text-paper/80 hover:bg-paper/10 hover:text-paper'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    className="absolute inset-0 bg-paper"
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
              const style = CATEGORY_STYLE[category.id] ?? { icon: Wrench, short: '' };
              const Icon = style.icon;
              const number = String(SKILL_CATEGORIES.indexOf(category) + 1).padStart(2, '0');
              return (
                <motion.li
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="card-dark group/card flex flex-col transition-colors duration-300 hover:border-paper/60"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-(--line) p-5">
                    <div>
                      <p className="label-mono text-ash">
                        {number} — {String(category.skills.length).padStart(2, '0')} tools
                      </p>
                      <h3 className="font-display mt-2 text-3xl">{category.title}</h3>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center border border-paper/40 transition-colors duration-300 group-hover/card:bg-paper group-hover/card:text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="px-5 pt-4 text-sm leading-relaxed text-ash">{category.description}</p>
                  <ul className="space-y-1 p-3">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="group flex items-center gap-3 border border-transparent p-2 transition-colors hover:border-paper/25 hover:bg-paper/[0.04]"
                      >
                        <span className="grid h-10 w-12 shrink-0 place-items-center border border-paper/40 font-mono text-[10px] font-bold text-paper transition-colors group-hover:bg-paper group-hover:text-ink">
                          {monogram(skill.name)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-bold text-paper">{skill.name}</span>
                          <span className="block text-xs leading-snug text-ash">{skill.context}</span>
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
    </section>
  );
};
