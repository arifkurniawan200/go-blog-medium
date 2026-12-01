import { useState } from 'react';
import type { PortfolioI18n } from '../data/i18n';

interface SystemFlowExplorerProps {
  data: PortfolioI18n;
  radius: number;
}

export function SystemFlowExplorer({ data, radius }: SystemFlowExplorerProps) {
  const [activeId, setActiveId] = useState(data.archFlows[0].id);
  const flow = data.archFlows.find((f) => f.id === activeId) || data.archFlows[0];

  return (
    <section id="systems" className="py-14 border-b border-[var(--border)]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="font-mono text-xs text-[var(--accent)] mb-1">02 · SYSTEM FLOW</div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
            {data.ui.systems.heading}
          </h2>
          <p className="text-sm text-[var(--fg-muted)] mt-1">{data.ui.systems.subtitle}</p>
        </div>

        {/* Architecture Switch Tabs */}
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {data.archFlows.map((item) => {
            const active = item.id === flow.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className="px-3 py-1.5 border cursor-pointer transition-colors"
                style={{
                  borderRadius: `${radius}px`,
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                  color: active ? 'var(--accent-fg)' : 'var(--fg)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)'
                }}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pure SVG + CSS Animated Pipeline Card */}
      <div
        className="border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5"
        style={{ borderRadius: `${radius}px` }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-xs text-[var(--fg-muted)]">{flow.company}</div>
            <h3 className="text-base sm:text-lg font-semibold text-[var(--fg)] mt-0.5">
              {flow.title}
            </h3>
          </div>
          <span
            className="px-2.5 py-1 font-mono text-xs tabular"
            style={{
              borderRadius: `${Math.max(4, radius - 4)}px`,
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent)'
            }}
          >
            {flow.latencyTag}
          </span>
        </div>

        {/* 4-Node Pipeline */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {flow.nodes.map((node) => (
            <div
              key={node.step}
              className="border border-[var(--border)] bg-[var(--surface-2)] p-3.5 transition-transform hover:-translate-y-0.5"
              style={{ borderRadius: `${Math.max(4, radius - 2)}px` }}
            >
              <div className="font-mono text-[11px] text-[var(--accent)] tabular">
                {node.step}
              </div>
              <div className="font-semibold text-sm text-[var(--fg)] mt-1">{node.label}</div>
              <div className="font-mono text-[11px] text-[var(--fg-muted)] mt-0.5">
                {node.tech}
              </div>
            </div>
          ))}
        </div>

        {/* Pure SVG Animated Data Flow Line */}
        <svg viewBox="0 0 600 14" className="w-full h-3.5" aria-hidden="true">
          <line
            x1="8"
            y1="7"
            x2="592"
            y2="7"
            stroke="var(--accent)"
            strokeWidth="2"
            className="flow-line"
          />
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--fg-muted)]">
          <span>{flow.metrics}</span>
          <span style={{ color: 'var(--accent)' }}>{data.ui.systems.statusLabel}</span>
        </div>
      </div>
    </section>
  );
}
