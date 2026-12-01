import { ArrowDownRight } from 'lucide-react';
import type { PortfolioI18n } from '../data/i18n';

interface HeroWordmarkProps {
  data: PortfolioI18n;
  hue: number;
  radius: number;
  hues: number[];
  onShiftHue: (hue: number) => void;
  onChangeRadius: (radius: number) => void;
}

export function HeroWordmark({
  data,
  hue,
  radius,
  hues,
  onShiftHue,
  onChangeRadius
}: HeroWordmarkProps) {
  const letters = data.profile.wordmark.split('');

  return (
    <section className="pt-12 sm:pt-20 pb-12 border-b border-[var(--border)] animate-fade-up">
      <div className="space-y-6">
        {/* Top Meta Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--fg-muted)]">
          <span>{data.profile.name.toUpperCase()}</span>
          <span>{data.profile.location} · OKLCH({hue}°)</span>
        </div>

        {/* Oversized Wordmark with Bounding Box Annotation (hipuku.dev signature) */}
        <div>
          <div
            className="inline-block relative border border-dashed border-[var(--border-strong)] px-4 sm:px-6 py-3 sm:py-4"
            style={{ borderRadius: `${radius}px` }}
          >
            <span className="absolute -top-2.5 left-3 px-1.5 bg-[var(--bg)] font-mono text-[10px] sm:text-[11px] text-[var(--fg-muted)] tabular">
              384 × 96 · font-size: var(--text-wordmark)
            </span>

            <h1
              className="font-extrabold tracking-[-0.04em] leading-none select-none"
              style={{ fontSize: 'var(--text-wordmark)' }}
              aria-label={`${data.profile.name} — ${data.profile.role}`}
            >
              {letters.map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  className="letter-hue"
                  onMouseEnter={() => onShiftHue(hues[idx % hues.length])}
                  onClick={() => onShiftHue(hues[(idx + 1) % hues.length])}
                  style={{
                    color: idx >= letters.length - 1 ? 'var(--accent)' : 'var(--fg)'
                  }}
                >
                  {ch}
                </span>
              ))}
            </h1>
          </div>

          <p className="mt-2.5 font-mono text-xs text-[var(--accent)]">
            ↑ {data.ui.hoverWordmarkHint}
          </p>
        </div>

        {/* Role & Bio */}
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs sm:text-sm font-medium text-[var(--fg)]">
            {data.profile.role}
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)]">
            {data.profile.bio}
          </p>
        </div>

        {/* Clean Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#experience"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[var(--accent)] text-[var(--accent-fg)] transition-transform hover:-translate-y-0.5"
            style={{ borderRadius: `${radius}px` }}
          >
            <span>{data.ui.ctaExperience}</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            style={{ borderRadius: `${radius}px` }}
          >
            <span>{data.ui.ctaContact}</span>
          </a>
        </div>

        {/* Live Design-System Token Strip */}
        <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="text-[var(--fg-muted)] mr-1">{data.ui.tokensLabel}:</span>
          {hues.map((h) => {
            const active = hue === h;
            return (
              <button
                key={h}
                type="button"
                onClick={() => onShiftHue(h)}
                className="px-2.5 py-1 border cursor-pointer transition-colors tabular"
                style={{
                  borderRadius: `${radius}px`,
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                  color: active ? 'var(--accent-fg)' : 'var(--fg)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)'
                }}
              >
                {data.ui.hueLabel} {h}°
              </button>
            );
          })}
          <span className="text-[var(--fg-muted)] opacity-40 mx-1">|</span>
          {[0, 8, 16].map((r) => {
            const active = radius === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onChangeRadius(r)}
                className="px-2.5 py-1 border cursor-pointer transition-colors tabular"
                style={{
                  borderRadius: `${radius}px`,
                  backgroundColor: active ? 'var(--fg)' : 'var(--surface)',
                  color: active ? 'var(--bg)' : 'var(--fg)',
                  borderColor: active ? 'var(--fg)' : 'var(--border)'
                }}
              >
                R:{r}px
              </button>
            );
          })}
        </div>

        {/* Compact Editorial Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {data.ui.stats.map((st) => (
            <div
              key={st.label}
              className="border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-colors"
              style={{ borderRadius: `${radius}px` }}
            >
              <div className="font-mono text-xl sm:text-2xl font-semibold text-[var(--fg)] tabular">
                {st.value}
              </div>
              <div className="text-xs text-[var(--fg-muted)] mt-1">{st.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
