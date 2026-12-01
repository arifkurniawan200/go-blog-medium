import { useEffect, useMemo, useState } from 'react';
import type { PortfolioI18n } from '../data/i18n';

interface StackGridProps {
  data: PortfolioI18n;
  radius: number;
}

export function StackGrid({ data, radius }: StackGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeId, setActiveId] = useState(data.skills[0].id);

  useEffect(() => {
    setSelectedCategory('ALL');
  }, [data.lang]);

  const categories = useMemo(
    () => Array.from(new Set(data.skills.map((s) => s.category))),
    [data.skills]
  );

  const visibleSkills = useMemo(() => {
    if (selectedCategory === 'ALL') return data.skills;
    return data.skills.filter((s) => s.category === selectedCategory);
  }, [data.skills, selectedCategory]);

  const activeSkill = data.skills.find((s) => s.id === activeId) || data.skills[0];

  return (
    <section id="stack" className="py-14 border-b border-[var(--border)]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="font-mono text-xs text-[var(--accent)] mb-1">03 · TECH STACK</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
            {data.ui.stack.heading}
          </h2>
          <p className="text-sm text-[var(--fg-muted)] mt-1">{data.ui.stack.subtitle}</p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {['ALL', ...categories].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="px-2.5 py-1 border cursor-pointer transition-colors"
                style={{
                  borderRadius: `${radius}px`,
                  backgroundColor: active ? 'var(--fg)' : 'var(--surface)',
                  color: active ? 'var(--bg)' : 'var(--fg-muted)',
                  borderColor: active ? 'var(--fg)' : 'var(--border)'
                }}
              >
                {cat === 'ALL' ? data.ui.stack.allFilter : cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 items-start">
        {/* Compact Tech Chips */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {visibleSkills.map((skill) => {
            const selected = activeSkill.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onMouseEnter={() => setActiveId(skill.id)}
                onClick={() => setActiveId(skill.id)}
                className="text-left p-3 border transition-all hover:-translate-y-0.5 cursor-pointer"
                style={{
                  borderRadius: `${radius}px`,
                  backgroundColor: selected ? 'var(--accent-soft)' : 'var(--surface)',
                  borderColor: selected ? 'var(--accent)' : 'var(--border)'
                }}
              >
                <div className="font-mono text-[11px] text-[var(--fg-muted)]">
                  {skill.shortCode}
                </div>
                <div className="font-semibold text-sm text-[var(--fg)] mt-0.5">
                  {skill.name}
                </div>
                <div className="font-mono text-[10px] text-[var(--fg-muted)] mt-0.5">
                  {skill.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimal Inspector Note */}
        <aside
          className="lg:col-span-4 border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-2"
          style={{ borderRadius: `${radius}px` }}
        >
          <div className="flex items-center justify-between font-mono text-[11px] text-[var(--fg-muted)]">
            <span>{activeSkill.category.toUpperCase()}</span>
            <span style={{ color: 'var(--accent)' }}>{activeSkill.shortCode}</span>
          </div>
          <div className="text-lg font-bold text-[var(--fg)]">{activeSkill.name}</div>
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{activeSkill.tooltip}</p>
          <div className="pt-2 border-t border-[var(--border)] font-mono text-[11px] text-[var(--fg-muted)]">
            {data.ui.stack.inspectorHint}
          </div>
        </aside>
      </div>
    </section>
  );
}
