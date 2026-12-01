import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { PortfolioI18n } from '../data/i18n';

interface FooterContactProps {
  data: PortfolioI18n;
  radius: number;
}

export function FooterContact({ data, radius }: FooterContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(data.profile.email).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <footer id="contact" className="pt-14 pb-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
            {data.ui.contact.bottomPrompt}
          </h2>
          <p className="text-sm text-[var(--fg-muted)] max-w-xl">{data.ui.contact.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] font-mono text-xs cursor-pointer transition-colors self-start sm:self-auto"
          style={{ borderRadius: `${radius}px` }}
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? data.ui.contact.copiedEmail : data.ui.contact.copyEmail}</span>
        </button>
      </div>

      {/* Clean Contact Links Row */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {data.contactLinks.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className="group border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] p-3.5 transition-all hover:-translate-y-0.5 flex items-center justify-between gap-2"
            style={{ borderRadius: `${radius}px` }}
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-[var(--fg-muted)]">{item.label}</div>
              <div className="text-xs sm:text-sm font-medium text-[var(--fg)] truncate mt-0.5">
                {item.value}
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--fg-muted)] group-hover:text-[var(--accent)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>

      <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--fg-muted)]">
        <span>{data.profile.footerText}</span>
        <span>{data.profile.email}</span>
      </div>
    </footer>
  );
}
