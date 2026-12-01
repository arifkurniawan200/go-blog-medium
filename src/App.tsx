import { useEffect, useMemo, useState } from 'react';
import { getInitialLanguage, getPortfolioI18n, type Language } from './data/i18n';
import { Header } from './components/Header';
import { HeroWordmark } from './components/HeroWordmark';
import { ExperienceLedger } from './components/ExperienceLedger';
import { SystemFlowExplorer } from './components/SystemFlowExplorer';
import { StackGrid } from './components/StackGrid';
import { FooterContact } from './components/FooterContact';

const HUE_PRESETS = [214, 158, 28, 350, 192, 46];

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [dark, setDark] = useState(false);
  const [wire, setWire] = useState(false);
  const [hue, setHue] = useState(HUE_PRESETS[0]);
  const [radius, setRadius] = useState(12);

  const data = useMemo(() => getPortfolioI18n(language), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem('ak_portfolio_lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    document.documentElement.style.setProperty('--hue', String(hue));
  }, [hue]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className={`min-h-screen transition-colors ${wire ? 'wire-mode' : ''}`}>
      <Header
        data={data}
        language={language}
        dark={dark}
        wire={wire}
        onChangeLanguage={setLanguage}
        onToggleDark={() => setDark((d) => !d)}
        onToggleWire={() => setWire((w) => !w)}
      />

      <main id="main-content" className="max-w-5xl mx-auto px-4 sm:px-6">
        <HeroWordmark
          data={data}
          hue={hue}
          radius={radius}
          hues={HUE_PRESETS}
          onShiftHue={setHue}
          onChangeRadius={setRadius}
        />

        <ExperienceLedger data={data} radius={radius} />

        <SystemFlowExplorer data={data} radius={radius} />

        <StackGrid data={data} radius={radius} />

        <FooterContact data={data} radius={radius} />
      </main>
    </div>
  );
}
