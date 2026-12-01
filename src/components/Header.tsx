import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, PortfolioI18n } from '../data/i18n';

interface HeaderProps {
  data: PortfolioI18n;
  language: Language;
  dark: boolean;
  wire: boolean;
  onChangeLanguage: (lang: Language) => void;
  onToggleDark: () => void;
  onToggleWire: () => void;
}

export function Header({
  data,
  language,
  dark,
  wire,
  onChangeLanguage,
  onToggleDark,
  onToggleWire
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-[var(--border)] bg-[var(--bg)]/85 transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] px-3 py-1.5 rounded-lg font-mono text-xs bg-[var(--accent)] text-[var(--accent-fg)]"
      >
        {data.ui.skipToContent}
      </a>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: WIRE · Payload pill + Theme & Lang */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleWire}
            aria-pressed={wire}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border font-mono text-[11px] tabular cursor-pointer transition-colors"
            style={{
              borderColor: wire ? 'var(--accent)' : 'var(--border)',
              backgroundColor: wire ? 'var(--accent-soft)' : 'var(--surface)',
              color: wire ? 'var(--accent)' : 'var(--fg)'
            }}
            title="Toggle layout WIRE x-ray mode"
          >
            <span className="font-semibold">{data.ui.wireLabel}</span>
            <span className="text-[var(--fg-muted)]">{data.ui.payloadLabel}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? data.ui.themeLight : data.ui.themeDark}
            title={dark ? data.ui.themeLight : data.ui.themeDark}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          {/* ID | EN Language Switch */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px]"
          >
            {(['en', 'id'] as const).map((code) => {
              const active = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLanguage(code)}
                  aria-pressed={active}
                  className="px-2 py-1 rounded-md cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    color: active ? 'var(--accent-fg)' : 'var(--fg-muted)'
                  }}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Kinetic Nav with Tabular Counts */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {data.nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="kinetic-nav-item text-sm font-medium text-[var(--fg)] py-1"
            >
              <span className="nav-text">{item.label}</span>
              <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular">
                {item.count}
              </span>
            </a>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="md:hidden p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] cursor-pointer"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 flex flex-col gap-1"
        >
          {data.nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-2.5 px-2 rounded-lg text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-2)]"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-[var(--fg-muted)] tabular">
                {item.count}
              </span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
