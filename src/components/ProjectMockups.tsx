import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  Database,
  Gamepad2,
  GitBranch,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectMockupProps {
  project: ProjectItem;
  /** Fill the parent's height (wide card layout) instead of a fixed height. */
  fill?: boolean;
}

const Screen: React.FC<{ fill?: boolean; tag?: string; children: React.ReactNode }> = ({ fill, tag, children }) => (
  <div
    className={`bg-dots relative flex w-full flex-col justify-between overflow-hidden bg-ink-2 p-4 font-mono text-xs text-paper [--dot:rgb(255_255_255/0.07)] [--fg:var(--color-paper)] sm:p-5 ${
      fill ? 'h-64 sm:h-80 lg:h-full lg:min-h-[420px]' : 'h-64 sm:h-72'
    }`}
  >
    {fill && tag && (
      // Outlined watermark of the project name across the empty screen space
      <span
        aria-hidden="true"
        className="font-display text-outline pointer-events-none absolute inset-x-0 top-[22%] hidden text-center text-[clamp(4.5rem,9vw,8.5rem)] leading-none opacity-20 lg:block"
        style={{ '--stroke-w': '1.5px' } as React.CSSProperties}
      >
        {tag}
      </span>
    )}
    <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
  </div>
);

const tagFor = (project: ProjectItem) => project.title.split(' — ')[0];

const TitleBar: React.FC<{ icon: React.ElementType; title: string; meta: string; color: string }> = ({
  icon: Icon,
  title,
  meta,
  color,
}) => (
  <div className="flex items-center justify-between gap-3 border-b border-paper/15 pb-2.5 text-[11px]">
    <span className={`inline-flex min-w-0 items-center gap-1.5 font-bold ${color}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{title}</span>
    </span>
    <span className="hidden shrink-0 text-ash sm:inline">{meta}</span>
  </div>
);

const Panel: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`border border-paper/15 bg-ink p-3 ${className}`}>{children}</div>
);

const Footer: React.FC<{ left: string; right: string }> = ({ left, right }) => (
  <div className="flex items-center justify-between gap-3 text-[10px] text-paper/45">
    <span className="truncate">{left}</span>
    <span className="hidden truncate sm:inline">{right}</span>
  </div>
);

const ImageScreen: React.FC<{ project: ProjectItem; fill?: boolean; alt: string; caption: string; meta: string }> = ({
  project,
  fill,
  alt,
  caption,
  meta,
}) => (
  <div
    className={`relative w-full overflow-hidden bg-ink-2 ${
      fill ? 'h-64 sm:h-80 lg:h-full lg:min-h-[420px]' : 'h-64 sm:h-72'
    }`}
  >
    {project.previewImage && (
      <img
        src={project.previewImage}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={1376}
        height={768}
        className="img-mono h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3 font-mono text-[11px] text-paper">
      <span className="inline-flex min-w-0 items-center gap-1.5 font-bold text-paper">
        <Gamepad2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{caption}</span>
      </span>
      <span className="hidden shrink-0 sm:inline">{meta}</span>
    </div>
  </div>
);

/** Visual header for each project: a screenshot when available, otherwise a stylised UI mock. */
export const ProjectMockup: React.FC<ProjectMockupProps> = ({ project, fill }) => {
  switch (project.id) {
    case 'repolens':
      return (
        <Screen fill={fill} tag={tagFor(project)}>
          <TitleBar icon={GitBranch} title="RepoLens · Tree-sitter AST + LanceDB Hybrid RAG" meta="Grounding Score: 0.96" color="text-paper" />
          <div className="my-auto grid grid-cols-12 gap-3 py-3">
            <Panel className="col-span-5 space-y-1.5 text-[11px] text-paper/60 sm:col-span-4">
              <div className="font-bold text-paper">src/retriever/</div>
              <div className="pl-2 font-bold text-paper">├─ hybrid_bm25.py</div>
              <div className="pl-2 text-paper/85">├─ ast_chunker.py</div>
              <div className="pl-2">└─ drift_check.py</div>
              <div className="pt-1 text-[10px] text-paper/40">LanceDB · 1,420 AST nodes</div>
            </Panel>
            <Panel className="col-span-7 space-y-2 sm:col-span-8">
              <p className="font-sans text-[11.5px] leading-snug text-paper/90">
                Retrieval merges dense vector embeddings with lexical BM25 and expands caller/callee graphs before
                verifying spans on disk.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-1 border border-paper/40 bg-paper/[0.06] p-2 text-[10.5px] text-paper">
                <span className="min-w-0 break-all">Citation: src/retriever/hybrid_bm25.py:42-68</span>
                <span className="inline-flex items-center gap-1 text-ash">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Verified on disk
                </span>
              </div>
              <div className="text-[10px] text-ash">Doc-Drift Check: 0 contradictions detected in README.md</div>
            </Panel>
          </div>
          <Footer left="Tree-sitter · Hybrid Dense + BM25" right="CitationCard.tsx · DriftFinding.tsx" />
        </Screen>
      );

    case 'resumeiq':
      return (
        <Screen fill={fill} tag={tagFor(project)}>
          <TitleBar icon={Sparkles} title="ResumeIQ · ATS & Semantic JD Analyzer" meta="Groq LLM + LaTeX Export" color="text-paper" />
          <div className="my-auto grid grid-cols-12 gap-3 py-3">
            <Panel className="col-span-5 flex flex-col justify-between gap-1">
              <div className="text-[10px] text-paper/60">ATS Compatibility</div>
              <div className="font-display text-5xl text-paper">
                88<span className="font-mono text-xs text-paper/50">/100</span>
              </div>
              <div className="text-[10px] text-ash">60%+ Keyword Match Boost</div>
            </Panel>
            <Panel className="col-span-7 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-paper/60">TF-IDF Similarity</span>
                <span className="font-bold text-paper">0.84</span>
              </div>
              <div className="h-2.5 w-full border border-paper/20 bg-paper/10">
                <div className="h-full w-4/5 bg-paper" />
              </div>
              <div className="pt-1 text-[10px] text-paper/80">
                Matched: <span className="font-bold text-paper">FastAPI · React · System Design</span>
              </div>
              <div className="text-[10px] text-ash">
                Gap Identified: <span className="text-paper/80">Add quantified latency metrics</span>
              </div>
            </Panel>
          </div>
          <Footer left="ats_engine.py · latex_service.py" right="Supabase · FastAPI · React" />
        </Screen>
      );

    case 'datascope':
      return (
        <Screen fill={fill} tag={tagFor(project)}>
          <TitleBar icon={Database} title="DataScope · SQLite Workspace + Gemini NL→SQL" meta="Monaco · Mermaid ER" color="text-paper" />
          <div className="my-auto grid grid-cols-12 gap-3 py-3">
            <Panel className="col-span-5 space-y-1 text-[10.5px] sm:col-span-4">
              <div className="font-bold text-paper">tables (3)</div>
              <div className="font-bold text-paper">▸ users (id PK, spend)</div>
              <div className="text-paper/60">▸ orders (id PK, user_id)</div>
              <div className="text-paper/60">▸ events (ts, payload)</div>
            </Panel>
            <Panel className="col-span-7 space-y-1.5 text-[10.5px] sm:col-span-8">
              <div className="text-paper/70">
                <span className="font-bold text-paper">SELECT</span> u.name, <span className="font-bold text-paper">SUM</span>
                (o.total) <span className="font-bold text-paper">FROM</span> users u <span className="font-bold text-paper">JOIN</span>{' '}
                orders o...
              </div>
              <div className="border border-paper/40 bg-paper/[0.06] p-1.5 text-[10px] text-paper">
                EXPLAIN QUERY PLAN: SEARCH o USING INDEX idx_user_id (0.4ms)
              </div>
              <div className="text-[10px] text-paper/60">Profile: 0% missing values · Mermaid ER &amp; Recharts active</div>
            </Panel>
          </div>
          <Footer left="SQLite3 · Pandas · NumPy" right="QueryPlanView.tsx · SchemaDiagram.tsx" />
        </Screen>
      );

    case 'space-strike-3d':
      return (
        <ImageScreen
          project={project}
          fill={fill}
          alt="SPACE STRIKE 3D third-person WebGL space combat preview"
          caption="Three.js WebGL · GLSL Shaders · UnrealBloomPass"
          meta="5 Sectors · 3 Bosses"
        />
      );

    case 'spacehack':
      return (
        <ImageScreen
          project={project}
          fill={fill}
          alt="spaceHack — SPACE STRIKE 2D arcade game preview"
          caption="HTML5 Canvas · Web Audio API Synthesizer"
          meta="LocalStorage High Scores"
        />
      );

    case 'traffic-flow':
    default:
      return (
        <Screen fill={fill} tag={tagFor(project)}>
          <TitleBar
            icon={BarChart3}
            title="Bengaluru Traffic Flow Benchmark (8,936 Records · 14 Features)"
            meta="Folium + OSRM Routing"
            color="text-paper"
          />
          <div className="my-auto grid grid-cols-12 gap-3 py-3">
            <Panel className="col-span-12 space-y-2.5 text-[10.5px] sm:col-span-7">
              {[
                { label: '1D CNN (Conv1D 32→64)', value: 'R² = 0.9957 · MAE 640.2', width: '99%', color: 'bg-paper', text: 'text-paper' },
                { label: 'Tuned LSTM (50 epochs)', value: 'R² = 0.9400 · MAE 2,505.1', width: '94%', color: 'bg-paper/70', text: 'text-paper/85' },
                { label: 'HA + LSTM Ensemble', value: 'R² = 0.8272 · MAE 4,213.2', width: '83%', color: 'bg-paper/45', text: 'text-paper/70' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between gap-2 text-paper/80">
                    <span>{row.label}</span>
                    <span className={`font-bold ${row.text}`}>{row.value}</span>
                  </div>
                  <div className="h-2 w-full border border-paper/15 bg-paper/10">
                    <div className={`h-full ${row.color}`} style={{ width: row.width }} />
                  </div>
                </div>
              ))}
            </Panel>
            <Panel className="col-span-5 hidden flex-col justify-between gap-2 text-[10.5px] sm:flex">
              <div className="text-paper/60">Corridor: Whitefield, Bengaluru</div>
              <div>
                <div className="font-bold text-paper">Score: 27,986.67</div>
                <div className="text-[10px] text-paper/45">Threshold: 30,000 vol</div>
              </div>
              <div className="inline-flex items-center gap-1 font-bold text-paper">
                <Navigation className="h-3 w-3" aria-hidden="true" /> Route Decision: Normal Corridor
              </div>
            </Panel>
          </div>
          <Footer left="StandardScaler · LabelEncoder · 80/20 Split" right="SVR (R² 0.028) · HA (R² 0.344)" />
        </Screen>
      );
  }
};
