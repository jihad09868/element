import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
  elements,
  ALL_CATEGORIES,
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  type Element,
  type Category,
} from './data/elements';
import { cn } from './utils/cn';

// ─── Element Cell ────────────────────────────────────────────────
function ElementCell({
  element,
  dimmed,
  highlighted,
  onClick,
  onHover,
}: {
  element: Element;
  dimmed: boolean;
  highlighted: boolean;
  onClick: () => void;
  onHover: (el: Element | null) => void;
}) {
  const colors = CATEGORY_COLORS[element.category];
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => onHover(element)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        'relative flex flex-col items-center justify-center rounded-md border-2 p-0.5 transition-all duration-200 cursor-pointer select-none',
        'w-full aspect-square min-w-0',
        colors.bg,
        colors.border,
        colors.text,
        dimmed && 'opacity-20 scale-95',
        highlighted && 'ring-2 ring-offset-1 ring-blue-500 scale-105 z-10 shadow-lg',
        !dimmed && !highlighted && 'hover:scale-110 hover:shadow-md hover:z-10'
      )}
      title={element.name}
    >
      <span className="text-[7px] sm:text-[8px] md:text-[9px] font-medium leading-none opacity-70">{element.atomicNumber}</span>
      <span className="text-[11px] sm:text-sm md:text-base font-bold leading-tight">{element.symbol}</span>
      <span className="text-[5px] sm:text-[6px] md:text-[7px] leading-none truncate w-full text-center opacity-70 hidden sm:block">{element.name}</span>
    </button>
  );
}

// ─── Element Modal ───────────────────────────────────────────────
function ElementModal({ element, onClose }: { element: Element; onClose: () => void }) {
  const colors = CATEGORY_COLORS[element.category];
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={modalRef}
        className={cn('relative max-w-md w-full rounded-2xl shadow-2xl p-6 sm:p-8 border-2', colors.bg, colors.border)}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20 transition-colors text-lg font-bold"
        >
          ×
        </button>

        <div className="flex items-start gap-4 mb-6">
          <div className={cn('w-20 h-20 rounded-xl flex items-center justify-center text-white text-3xl font-bold shadow-lg', colors.badge)}>
            {element.symbol}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{element.name}</h2>
            <p className="text-sm opacity-70">Atomic Number {element.atomicNumber}</p>
            <span className={cn('inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white', colors.badge)}>
              {CATEGORY_LABELS[element.category]}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InfoCard label="Atomic Mass" value={`${element.atomicMass} u`} />
          <InfoCard label="Phase (STP)" value={element.phase} />
          <InfoCard label="Electron Config" value={element.electronConfig} className="col-span-2" />
          <InfoCard label="Year Discovered" value={element.yearDiscovered} />
          <InfoCard label="Period / Group" value={`${element.row <= 7 ? element.row : element.row === 9 ? 6 : 7} / ${element.col}`} />
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn('bg-white/60 rounded-lg p-3', className)}>
      <div className="text-[10px] uppercase tracking-wider font-semibold opacity-50 mb-1">{label}</div>
      <div className="text-sm font-semibold break-all">{value}</div>
    </div>
  );
}

// ─── Hover Preview ──────────────────────────────────────────────
function HoverPreview({ element }: { element: Element }) {
  const colors = CATEGORY_COLORS[element.category];
  return (
    <div className={cn('flex items-center gap-3 p-3 rounded-xl border-2 transition-all', colors.bg, colors.border)}>
      <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl font-bold', colors.badge)}>
        {element.symbol}
      </div>
      <div>
        <div className="font-bold text-sm">{element.name}</div>
        <div className="text-xs opacity-70">#{element.atomicNumber} · {element.atomicMass} u · {element.phase}</div>
      </div>
    </div>
  );
}

// ─── Quiz Component ─────────────────────────────────────────────
type QuizMode = 'symbol-to-name' | 'name-to-symbol' | 'number-to-name';

function Quiz() {
  const [mode, setMode] = useState<QuizMode>('symbol-to-name');
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState<Element | null>(null);
  const [options, setOptions] = useState<Element[]>([]);
  const [selected, setSelected] = useState<Element | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const generateQuestion = useCallback(() => {
    const answer = elements[Math.floor(Math.random() * elements.length)];
    const wrongSet = new Set<number>([answer.atomicNumber]);
    const wrongs: Element[] = [];
    while (wrongs.length < 3) {
      const r = elements[Math.floor(Math.random() * elements.length)];
      if (!wrongSet.has(r.atomicNumber)) {
        wrongSet.add(r.atomicNumber);
        wrongs.push(r);
      }
    }
    const allOptions = [...wrongs, answer].sort(() => Math.random() - 0.5);
    setCurrent(answer);
    setOptions(allOptions);
    setSelected(null);
  }, []);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion, mode]);

  const handleSelect = (el: Element) => {
    if (selected) return;
    setSelected(el);
    setTotal(t => t + 1);
    if (el.atomicNumber === current?.atomicNumber) {
      setScore(s => s + 1);
      setStreak(s => {
        const next = s + 1;
        setBestStreak(b => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const isCorrect = selected && current && selected.atomicNumber === current.atomicNumber;
  const isWrong = selected && current && selected.atomicNumber !== current.atomicNumber;

  const getQuestion = () => {
    if (!current) return '';
    switch (mode) {
      case 'symbol-to-name': return current.symbol;
      case 'name-to-symbol': return current.name;
      case 'number-to-name': return `#${current.atomicNumber}`;
    }
  };

  const getOptionLabel = (el: Element) => {
    switch (mode) {
      case 'symbol-to-name': return el.name;
      case 'name-to-symbol': return el.symbol;
      case 'number-to-name': return el.name;
    }
  };

  const getQuestionLabel = () => {
    switch (mode) {
      case 'symbol-to-name': return 'What element has this symbol?';
      case 'name-to-symbol': return 'What is the symbol for this element?';
      case 'number-to-name': return 'What element has this atomic number?';
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Mode selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {([
          ['symbol-to-name', '🔤 Symbol → Name'],
          ['name-to-symbol', '🏷️ Name → Symbol'],
          ['number-to-name', '🔢 Number → Name'],
        ] as [QuizMode, string][]).map(([m, label]) => (
          <button
            key={m}
            onClick={() => { setMode(m); setScore(0); setTotal(0); setStreak(0); }}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-semibold transition-all',
              mode === m
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-white text-slate-700 hover:bg-indigo-50 border border-slate-200'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Score */}
      <div className="flex justify-center gap-6 text-center">
        <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 min-w-[80px]">
          <div className="text-2xl font-bold text-indigo-600">{score}/{total}</div>
          <div className="text-xs text-slate-500 font-medium">Score</div>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 min-w-[80px]">
          <div className="text-2xl font-bold text-amber-500">🔥 {streak}</div>
          <div className="text-xs text-slate-500 font-medium">Streak</div>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 min-w-[80px]">
          <div className="text-2xl font-bold text-emerald-500">⭐ {bestStreak}</div>
          <div className="text-xs text-slate-500 font-medium">Best</div>
        </div>
      </div>

      {/* Question */}
      {current && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 text-center space-y-4">
          <p className="text-sm text-slate-500 font-medium">{getQuestionLabel()}</p>
          <div className={cn(
            'inline-flex items-center justify-center w-24 h-24 rounded-2xl text-white text-4xl font-bold shadow-lg',
            CATEGORY_COLORS[current.category].badge
          )}>
            {getQuestion()}
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {options.map(opt => {
              const isThis = selected?.atomicNumber === opt.atomicNumber;
              const isAnswer = current.atomicNumber === opt.atomicNumber;
              let style = 'bg-slate-50 hover:bg-indigo-50 border-slate-200 text-slate-800';
              if (selected) {
                if (isAnswer) style = 'bg-emerald-100 border-emerald-400 text-emerald-800';
                else if (isThis && !isAnswer) style = 'bg-red-100 border-red-400 text-red-800';
                else style = 'bg-slate-50 border-slate-200 text-slate-400';
              }
              return (
                <button
                  key={opt.atomicNumber}
                  onClick={() => handleSelect(opt)}
                  disabled={!!selected}
                  className={cn(
                    'p-3 rounded-xl border-2 font-semibold text-sm transition-all',
                    style,
                    !selected && 'cursor-pointer hover:scale-105',
                    selected && 'cursor-default'
                  )}
                >
                  {getOptionLabel(opt)}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="space-y-3 pt-2">
              {isCorrect && <p className="text-emerald-600 font-bold text-lg">✅ Correct!</p>}
              {isWrong && (
                <p className="text-red-600 font-bold text-lg">
                  ❌ Wrong! It was <span className="text-indigo-600">{current.name} ({current.symbol})</span>
                </p>
              )}
              <button
                onClick={generateQuestion}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-md"
              >
                Next Question →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Search Bar ─────────────────────────────────────────────────
function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search elements..."
        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
      />
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────
export function App() {
  const [activeTab, setActiveTab] = useState<'table' | 'quiz'>('table');
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [hoveredElement, setHoveredElement] = useState<Element | null>(null);
  const [search, setSearch] = useState('');
  const [activeCategories, setActiveCategories] = useState<Set<Category>>(new Set(ALL_CATEGORIES));
  const [temperatureFilter, setTemperatureFilter] = useState<'all' | 'solid' | 'liquid' | 'gas'>('all');

  const toggleCategory = (cat: Category) => {
    setActiveCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const selectAll = () => setActiveCategories(new Set(ALL_CATEGORIES));
  const selectNone = () => setActiveCategories(new Set());

  const filteredElements = useMemo(() => {
    return new Set(
      elements
        .filter(el => {
          if (!activeCategories.has(el.category)) return false;
          if (temperatureFilter !== 'all' && el.phase.toLowerCase() !== temperatureFilter) return false;
          if (search) {
            const s = search.toLowerCase();
            return (
              el.name.toLowerCase().includes(s) ||
              el.symbol.toLowerCase().includes(s) ||
              el.atomicNumber.toString().includes(s)
            );
          }
          return true;
        })
        .map(el => el.atomicNumber)
    );
  }, [activeCategories, search, temperatureFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-lg">
              Pt
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 hidden sm:block">Periodic Table</h1>
          </div>

          <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('table')}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-semibold transition-all',
                activeTab === 'table' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              )}
            >
              🧪 Table
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={cn(
                'px-4 py-1.5 rounded-lg text-sm font-semibold transition-all',
                activeTab === 'quiz' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              )}
            >
              🧠 Quiz
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-2 sm:px-4 py-4 sm:py-6">
        {activeTab === 'quiz' ? (
          <Quiz />
        ) : (
          <div className="space-y-4">
            {/* Controls Row */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search + Phase Filter */}
              <div className="flex gap-3 flex-1 min-w-0">
                <div className="flex-1 min-w-[160px]">
                  <SearchBar value={search} onChange={setSearch} />
                </div>
                <div className="flex gap-1 bg-white rounded-xl border border-slate-200 p-1">
                  {(['all', 'solid', 'liquid', 'gas'] as const).map(phase => (
                    <button
                      key={phase}
                      onClick={() => setTemperatureFilter(phase)}
                      className={cn(
                        'px-2.5 py-1 rounded-lg text-xs font-semibold transition-all capitalize',
                        temperatureFilter === phase
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'text-slate-500 hover:text-slate-700'
                      )}
                    >
                      {phase === 'all' ? '🌐 All' : phase === 'solid' ? '🧊 Solid' : phase === 'liquid' ? '💧 Liquid' : '💨 Gas'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Legend / Filters */}
            <div className="bg-white rounded-xl border border-slate-200 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Categories</span>
                <div className="flex gap-2">
                  <button onClick={selectAll} className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold">All</button>
                  <button onClick={selectNone} className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold">None</button>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_CATEGORIES.map(cat => {
                  const colors = CATEGORY_COLORS[cat];
                  const active = activeCategories.has(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className={cn(
                        'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border',
                        active
                          ? cn(colors.bg, colors.border, colors.text)
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      )}
                    >
                      <span className={cn('w-2.5 h-2.5 rounded-full', active ? colors.badge : 'bg-slate-300')} />
                      {CATEGORY_LABELS[cat]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hover Preview */}
            <div className="h-14">
              {hoveredElement ? (
                <HoverPreview element={hoveredElement} />
              ) : (
                <div className="flex items-center justify-center h-full text-sm text-slate-400">
                  Hover over an element to preview · Click to see details
                </div>
              )}
            </div>

            {/* Periodic Table Grid */}
            <div className="overflow-x-auto pb-4">
              <div
                className="grid gap-[2px] sm:gap-1 min-w-[700px]"
                style={{
                  gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
                  gridTemplateRows: 'repeat(10, minmax(0, auto))',
                }}
              >
                {/* Lanthanide/Actinide placeholder markers */}
                <div
                  className="flex items-center justify-center rounded-md border-2 border-dashed border-pink-300 bg-pink-50 text-[8px] sm:text-[10px] font-bold text-pink-500 aspect-square"
                  style={{ gridRow: 6, gridColumn: 3 }}
                >
                  57-71
                </div>
                <div
                  className="flex items-center justify-center rounded-md border-2 border-dashed border-rose-300 bg-rose-50 text-[8px] sm:text-[10px] font-bold text-rose-500 aspect-square"
                  style={{ gridRow: 7, gridColumn: 3 }}
                >
                  89-103
                </div>

                {/* Gap row 8 */}
                <div style={{ gridRow: 8, gridColumn: '1 / -1', height: '12px' }} />

                {/* Element cells */}
                {elements.map(el => (
                  <div
                    key={el.atomicNumber}
                    style={{ gridRow: el.row, gridColumn: el.col }}
                  >
                    <ElementCell
                      element={el}
                      dimmed={!filteredElements.has(el.atomicNumber)}
                      highlighted={hoveredElement?.atomicNumber === el.atomicNumber}
                      onClick={() => setSelectedElement(el)}
                      onHover={setHoveredElement}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="text-center text-xs text-slate-400">
              Showing {filteredElements.size} of {elements.length} elements
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {selectedElement && (
        <ElementModal
          element={selectedElement}
          onClose={() => setSelectedElement(null)}
        />
      )}
    </div>
  );
}
