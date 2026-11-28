import { useEffect, useState } from 'react';
import { UI_COPY, type Language } from '../../data/i18n';
import { BRAND } from '../../data/brand';
import { Hero } from '../Hero/Hero';
import { MenuSection } from '../MenuSection/MenuSection';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import './WelcomeScreen.scss';

interface WelcomeScreenProps {
  active: boolean;
}

export function WelcomeScreen({ active }: WelcomeScreenProps) {
  const [language, setLanguage] = useState<Language>('EN');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const copy = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  return (
    <div className="welcome">
      <div className="texture-overlay" aria-hidden="true" />

      <SiteHeader
        language={language}
        onLanguageChange={setLanguage}
        searchOpen={searchOpen}
        onSearchToggle={() => setSearchOpen((open) => !open)}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder={copy.searchPlaceholder}
      />

      <main className="welcome__main">
        <Hero copy={copy} active={active} />
        <MenuSection copy={copy} query={query} />
      </main>

      <footer className="site-footer container">
        <span>© {new Date().getFullYear()} {BRAND.name}</span>
        <span className="site-footer__tagline">{BRAND.tagline}</span>
      </footer>
    </div>
  );
}
