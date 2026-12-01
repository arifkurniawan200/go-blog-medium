import { useState } from 'react';
import { ChevronDown, MapPin, Pin } from 'lucide-react';
import type { PortfolioI18n } from '../data/i18n';

interface ExperienceLedgerProps {
  data: PortfolioI18n;
  radius: number;
}

export function ExperienceLedger({ data, radius }: ExperienceLedgerProps) {
  const [pinnedIds, setPinnedIds] = useState<Record<string, boolean>>({});

  const allExpanded = data.experiences.every((exp) => pinnedIds[exp.id]);

  const togglePin = (id: string) => {
    setPinnedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setPinnedIds({});
    } else {
      const next: Record<string, boolean> = {};
      data.experiences.forEach((exp) => {
        next[exp.id] = true;
      });
      setPinnedIds(next);
    }
  };

  return (
    <section id="experience" className="py-14 border-b border-[var(--border)]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="font-mono text-xs text-[var(--accent)] mb-1">
            01 · {data.ui.experience.hint}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
            {data.ui.experience.heading}
          </h2>
          <p className="text-sm text-[var(--fg-muted)] mt-1">{data.ui.experience.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="px-3 py-1.5 border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] font-mono text-xs cursor-pointer transition-colors"
          style={{ borderRadius: `${radius}px` }}
        >
          {allExpanded ? data.ui.experience.collapseAll : data.ui.experience.expandAll}
        </button>
      </div>

      {/* Career Ledger with Hover + Click Animated Task Drawers */}
      <div className="space-y-3">
        {data.experiences.map((exp) => {
          const isOpen = Boolean(pinnedIds[exp.id]);

          return (
            <article
              key={exp.id}
              onClick={() => togglePin(exp.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  togglePin(exp.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-expanded={isOpen}
              className={`job-card group border bg-[var(--surface)] p-4 sm:p-5 cursor-pointer transition-colors duration-200 ${
                isOpen
                  ? 'is-open border-[var(--accent)]'
                  : 'border-[var(--border)] hover:border-[var(--accent)]'
              }`}
              style={{ borderRadius: `${radius}px` }}
            >
              {/* Always-visible Summary Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-semibold text-[var(--fg)]">
                      {exp.company}
                    </h3>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-muted)]">
                        <MapPin className="w-3 h-3 text-[var(--accent)]" />
                        {exp.location}
                      </span>
                    )}
                    {exp.isFinalCastle && (
                      <span
                        className="px-2 py-0.5 font-mono text-[10px] font-medium"
                        style={{
                          borderRadius: `${Math.max(4, radius - 4)}px`,
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)'
                        }}
                      >
                        {data.ui.experience.activeBadge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium text-[var(--fg)]">{exp.role}</span>
                    <span className="text-[var(--fg-muted)]">·</span>
                    <span className="font-mono text-xs text-[var(--fg-muted)] tabular">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed pt-0.5">
                    {exp.summary}
                  </p>
                </div>

                {/* Right: OpenTelemetry Span Bar + Task Count Pill */}
                <div className="flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular">
                      {exp.highlights.length} {data.ui.experience.tasksUnit}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 border font-mono text-[11px] transition-colors"
                      style={{
                        borderRadius: `${Math.max(4, radius - 4)}px`,
                        borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: isOpen ? 'var(--accent-soft)' : 'var(--surface-2)',
                        color: isOpen ? 'var(--accent)' : 'var(--fg-muted)'
                      }}
                    >
                      {isOpen ? (
                        <>
                          <Pin className="w-3 h-3" />
                          <span>{data.ui.experience.pinnedLabel}</span>
                        </>
                      ) : (
                        <>
                          <span>{data.ui.experience.hoverToReveal}</span>
                          <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                        </>
                      )}
                    </span>
                  </div>

                  {/* Mini OpenTelemetry-style Trace Span Bar */}
                  <div className="hidden sm:flex items-center gap-2 w-44">
                    <div className="flex-1 h-2 rounded-full bg-[var(--surface-2)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          marginLeft: `${exp.spanOffsetPct}%`,
                          width: `${exp.spanWidthPct}%`,
                          backgroundColor: 'var(--accent)'
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-[var(--fg-muted)] tabular">
                      {exp.latencySpan.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hidden by Default -> Smoothly Revealed on Hover / Focus / Click */}
              <div className="task-drawer">
                <div className="task-drawer-inner">
                  <div className="pt-4 mt-4 border-t border-dashed border-[var(--border-strong)] space-y-3">
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 font-mono text-[11px] bg-[var(--surface-2)] text-[var(--fg)] border border-[var(--border)]"
                          style={{ borderRadius: `${Math.max(4, radius - 4)}px` }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Detailed Task Bullet List */}
                    <ul className="space-y-2">
                      {exp.highlights.map((task, tIdx) => (
                        <li
                          key={task}
                          className="task-item flex items-start gap-2.5 text-xs sm:text-sm text-[var(--fg)] leading-relaxed"
                          style={{ transitionDelay: `${tIdx * 35}ms` }}
                        >
                          <span
                            className="font-mono text-[11px] mt-0.5 shrink-0 tabular"
                            style={{ color: 'var(--accent)' }}
                          >
                            {String(tIdx + 1).padStart(2, '0')}
                          </span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
