import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Play, Terminal } from 'lucide-react';
import { HERO_WORKBENCH_TABS, WORKBENCH_TERMINAL_COMMANDS } from '../data/portfolioData';

/* ---------------------------------------------------------------------------
 * Tiny syntax highlighter (comments, strings, numbers, keywords) — enough for
 * the three short snippets shown here, without pulling in a library.
 * ------------------------------------------------------------------------- */

const KEYWORDS = new Set([
  'export', 'const', 'as', 'async', 'def', 'await', 'return', 'import', 'from', 'class', 'let', 'if', 'else', 'for', 'in',
]);

const TOKEN_RE = /(#[^\n]*|\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function highlight(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = TOKEN_RE.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [text, comment, str, num, word] = m;
    // Grayscale theme: tone + weight + style carry the token types.
    if (comment) out.push(<span key={key++} className="italic text-paper/35">{text}</span>);
    else if (str) out.push(<span key={key++} className="text-ash">{text}</span>);
    else if (num) out.push(<span key={key++} className="text-paper underline decoration-paper/30 underline-offset-2">{text}</span>);
    else if (word && KEYWORDS.has(word)) out.push(<span key={key++} className="font-bold text-paper">{text}</span>);
    else if (word && /^[A-Z]/.test(word)) out.push(<span key={key++} className="font-semibold text-paper/90">{text}</span>);
    else out.push(text);
    last = m.index + text.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** Interactive mini editor + terminal showing real snippets from the projects. */
export const CodeWorkbench: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [activeId, setActiveId] = useState(HERO_WORKBENCH_TABS[0].id);
  const [commandIndex, setCommandIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(0, HERO_WORKBENCH_TABS.findIndex((t) => t.id === activeId));
  const active = HERO_WORKBENCH_TABS[activeIndex];
  const highlighted = useMemo(() => highlight(active.code), [active.code]);
  const command = WORKBENCH_TERMINAL_COMMANDS[commandIndex];

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const next = (activeIndex + dir + HERO_WORKBENCH_TABS.length) % HERO_WORKBENCH_TABS.length;
    setActiveId(HERO_WORKBENCH_TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      className={`relative border-2 border-ink bg-ink-2 text-paper/75 shadow-hard-lg ${className}`}
    >
      {/* Window chrome + file tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-ink px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-paper" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
        </div>
        <div role="tablist" aria-label="Workbench files" className="flex flex-wrap gap-1.5" onKeyDown={onTabKeyDown}>
          {HERO_WORKBENCH_TABS.map((tab, i) => {
            const selected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`wb-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="wb-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                className={`border px-3 py-1 font-mono text-[11px] font-bold transition-colors ${
                  selected
                    ? 'border-paper bg-paper text-ink'
                    : 'border-paper/20 text-paper/70 hover:border-paper/60 hover:text-paper'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="label-mono hidden text-paper/50 sm:inline">{active.language}</span>
      </div>

      {/* Code */}
      <div
        id="wb-panel"
        role="tabpanel"
        aria-labelledby={`wb-tab-${activeIndex}`}
        tabIndex={0}
        className="bg-dots relative min-h-[260px] overflow-x-auto p-5 font-mono text-[12px] leading-relaxed [--dot:rgb(255_255_255/0.05)] [--focus:var(--color-paper)] sm:text-[13px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="whitespace-pre-wrap break-words"
          >
            <code>{highlighted}</code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Terminal */}
      <div className="space-y-3 border-t border-paper/10 bg-ink p-4 [--focus:var(--color-paper)]">
        <div className="flex items-center justify-between gap-3">
          <span className="label-mono inline-flex items-center gap-2 text-paper">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            workbench-shell
          </span>
          <button
            type="button"
            onClick={() => setCommandIndex((i) => (i + 1) % WORKBENCH_TERMINAL_COMMANDS.length)}
            className="btn btn-light btn-sm"
          >
            <Play className="h-3 w-3" />
            Run next check
          </button>
        </div>
        <div className="border border-paper/15 bg-ink-2 p-3 font-mono text-xs" aria-live="polite">
          <div className="truncate text-paper/85">
            <span className="font-bold text-paper">suchand@bmsce</span>
            <span className="text-paper/40">:~$ </span>
            {command.cmd}
          </div>
          <div className="mt-1.5 flex items-start gap-1.5 text-ash">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{command.res}</span>
          </div>
        </div>
        <div className="label-mono flex flex-wrap justify-between gap-2 text-[10px] text-paper/45">
          <span>React · Python · C++ · FastAPI · AI/RAG</span>
          <span className="text-paper/70">{active.output.split('·')[0]}</span>
        </div>
      </div>
    </div>
  );
};
