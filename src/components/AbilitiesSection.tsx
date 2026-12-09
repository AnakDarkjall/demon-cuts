import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { ABILITIES, type Ability } from '../data/abilities';
import { cn } from '../lib/utils';
import { Reveal, SectionHeader } from './Reveal';

function CalculationDiagram() {
  const nodes = [
    { x: 40, y: 110 },
    { x: 130, y: 50 },
    { x: 130, y: 110 },
    { x: 130, y: 170 },
    { x: 230, y: 30 },
    { x: 230, y: 80 },
    { x: 230, y: 140 },
    { x: 230, y: 190 },
    { x: 330, y: 110 },
  ];
  const links: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 4],
    [1, 5],
    [2, 5],
    [2, 6],
    [3, 6],
    [3, 7],
    [4, 8],
    [5, 8],
    [6, 8],
    [7, 8],
  ];
  const chosen = new Set(['0-2', '2-5', '5-8']);

  return (
    <svg viewBox="0 0 370 220" className="h-auto w-full" role="img" aria-label="Scenario tree with one prepared path">
      {links.map(([from, to]) => {
        const key = `${from}-${to}`;
        const isChosen = chosen.has(key);
        return (
          <line
            key={key}
            x1={nodes[from].x}
            y1={nodes[from].y}
            x2={nodes[to].x}
            y2={nodes[to].y}
            stroke={isChosen ? '#D7193F' : 'rgba(198,198,204,0.22)'}
            strokeWidth={isChosen ? 1.6 : 1}
            strokeDasharray={isChosen ? undefined : '3 5'}
          />
        );
      })}
      {nodes.map((node, index) => {
        const onPath = [0, 2, 5, 8].includes(index);
        return (
          <g key={index}>
            {onPath ? <circle cx={node.x} cy={node.y} r="10" fill="rgba(215,25,63,0.16)" /> : null}
            <circle
              cx={node.x}
              cy={node.y}
              r={onPath ? 4.5 : 3}
              fill={onPath ? '#D7193F' : 'rgba(198,198,204,0.45)'}
            />
          </g>
        );
      })}
      <text x="40" y="200" fill="#89858D" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        INPUTS
      </text>
      <text x="300" y="200" fill="#D7193F" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        PREPARED
      </text>
    </svg>
  );
}

function InsightDiagram() {
  const eye = (cx: number) => (
    <g>
      <ellipse cx={cx} cy="70" rx="46" ry="26" fill="rgba(215,25,63,0.06)" />
      <path
        d={`M ${cx - 46} 70 Q ${cx} 36 ${cx + 46} 70 Q ${cx} 104 ${cx - 46} 70 Z`}
        fill="none"
        stroke="rgba(198,198,204,0.45)"
        strokeWidth="1"
      />
      <circle cx={cx} cy="70" r="14" fill="rgba(215,25,63,0.28)" />
      <circle cx={cx} cy="70" r="8" fill="#D7193F" className="animate-pulse-slow" />
      <circle cx={cx} cy="70" r="3" fill="#09090B" />
    </g>
  );

  return (
    <svg viewBox="0 0 340 140" className="h-auto w-full" role="img" aria-label="A pair of glowing crimson eyes">
      <defs>
        <radialGradient id="insight-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D7193F" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D7193F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="170" cy="70" rx="160" ry="62" fill="url(#insight-glow)" />
      {eye(110)}
      {eye(230)}
    </svg>
  );
}

function InfluenceDiagram() {
  const centre = { x: 170, y: 110 };
  const satellites = Array.from({ length: 7 }, (_, index) => {
    const angle = (index / 7) * Math.PI * 2 - Math.PI / 2;
    return {
      x: centre.x + Math.cos(angle) * 82,
      y: centre.y + Math.sin(angle) * 72,
      active: index === 1 || index === 4 || index === 5,
    };
  });

  return (
    <svg viewBox="0 0 340 220" className="h-auto w-full" role="img" aria-label="Influence network around a single node">
      {satellites.map((satellite, index) => (
        <line
          key={`line-${index}`}
          x1={centre.x}
          y1={centre.y}
          x2={satellite.x}
          y2={satellite.y}
          stroke={satellite.active ? '#D7193F' : 'rgba(198,198,204,0.2)'}
          strokeWidth={satellite.active ? 1.4 : 1}
          strokeDasharray={satellite.active ? '6 6' : '2 6'}
        />
      ))}
      {satellites.map((satellite, index) => (
        <circle
          key={`node-${index}`}
          cx={satellite.x}
          cy={satellite.y}
          r={satellite.active ? 5 : 3.5}
          fill={satellite.active ? '#D7193F' : 'rgba(198,198,204,0.4)'}
        />
      ))}
      <circle cx={centre.x} cy={centre.y} r="16" fill="rgba(215,25,63,0.14)" />
      <circle cx={centre.x} cy={centre.y} r="7" fill="none" stroke="#D7193F" strokeWidth="1.4" />
      <circle cx={centre.x} cy={centre.y} r="2.5" fill="#F2EFF2" />
    </svg>
  );
}

function GambitDiagram({ ability }: { ability: Ability }) {
  const [stage, setStage] = useState(0);
  const stages = ability.gambit ?? [];
  const current = stages[stage];

  return (
    <div>
      <ol className="grid gap-2 sm:grid-cols-3" role="group" aria-label="Crimson Gambit stages">
        {stages.map((item, index) => {
          const isActive = index === stage;
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => setStage(index)}
                aria-pressed={isActive}
                className={cn(
                  'flex w-full flex-col gap-2 border p-4 text-left transition-colors duration-300',
                  isActive
                    ? 'border-crimson/70 bg-crimson/10'
                    : 'border-silver/10 bg-surface/50 hover:border-silver/30',
                )}
              >
                <span className={cn('font-mono text-[10px] tracking-[0.3em]', isActive ? 'text-crimson-bright' : 'text-muted')}>
                  {item.step}
                </span>
                <span className="font-display text-base tracking-[0.14em] text-ink">{item.name}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative mt-4 h-px w-full bg-silver/10" aria-hidden="true">
        <span
          className="absolute left-0 top-0 h-px bg-crimson transition-all duration-500"
          style={{ width: `${((stage + 1) / Math.max(stages.length, 1)) * 100}%` }}
        />
      </div>

      {current ? (
        <AnimatePresence mode="wait">
          <motion.p
            key={current.step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="mt-4 text-sm leading-relaxed text-silver/85"
          >
            {current.description}
          </motion.p>
        </AnimatePresence>
      ) : null}
    </div>
  );
}

function AbilityVisual({ ability }: { ability: Ability }) {
  switch (ability.visual) {
    case 'calculation':
      return <CalculationDiagram />;
    case 'insight':
      return <InsightDiagram />;
    case 'influence':
      return <InfluenceDiagram />;
    case 'gambit':
      return <GambitDiagram ability={ability} />;
  }
}

export function AbilitiesSection() {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const ability = ABILITIES.items[selected];

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = ABILITIES.items.length - 1;
    let next = selected;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = selected === lastIndex ? 0 : selected + 1;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = selected === 0 ? lastIndex : selected - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = lastIndex;
    else return;

    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="calculation"
      aria-labelledby="calculation-title"
      className="relative border-t border-silver/10 bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <SectionHeader
          id="calculation-title"
          eyebrow={ABILITIES.eyebrow}
          title={ABILITIES.title}
          intro={ABILITIES.intro}
        />

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Abilities"
              onKeyDown={onKeyDown}
              className="flex min-w-0 gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {ABILITIES.items.map((item, index) => {
                const isSelected = index === selected;
                return (
                  <button
                    key={item.index}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    role="tab"
                    type="button"
                    id={`ability-tab-${item.index}`}
                    aria-selected={isSelected}
                    aria-controls={`ability-panel-${item.index}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelected(index)}
                    className={cn(
                      'group relative min-w-[15rem] shrink-0 border p-5 text-left transition-colors duration-300 lg:min-w-0',
                      isSelected
                        ? 'border-crimson/60 bg-obsidian'
                        : 'border-silver/10 bg-obsidian/40 hover:border-silver/25',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-y-0 left-0 w-px bg-crimson transition-opacity duration-300',
                        isSelected ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">{item.index}</span>
                    <span className="mt-2 block font-display text-lg tracking-[0.1em] text-ink sm:text-xl">
                      {item.name}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.24em] text-crimson-bright-bright">
                      {item.classification}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              role="tabpanel"
              id={`ability-panel-${ability.index}`}
              aria-labelledby={`ability-tab-${ability.index}`}
              tabIndex={0}
              className="frame relative h-full p-6 sm:p-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={ability.index}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-silver/10 pb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-crimson-bright">
                      Ability {ability.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                      {ability.classification}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl tracking-[0.1em] text-ink sm:text-3xl">{ability.name}</h3>
                  <p className="mt-3 font-display text-base italic text-silver sm:text-lg">{ability.summary}</p>
                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[15px]">{ability.detail}</p>

                  <div className="mt-8 border border-silver/10 bg-obsidian/70 p-4 sm:p-6">
                    <AbilityVisual ability={ability} />
                  </div>

                  <div className="mt-6 flex items-start gap-3 border-l-2 border-crimson-deep bg-burgundy/30 p-4">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-silver">
                      <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-crimson-bright">
                        {ABILITIES.limitationLabel} —{' '}
                      </span>
                      {ability.limitation}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
