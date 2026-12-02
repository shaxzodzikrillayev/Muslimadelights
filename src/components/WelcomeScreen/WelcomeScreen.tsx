import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { UI_COPY, type Language } from '../../data/i18n';
import { AmbientBackground } from '../AmbientBackground/AmbientBackground';
import { Hero } from '../Hero/Hero';
import { MenuSection } from '../MenuSection/MenuSection';
import { QrMenu } from '../QrMenu/QrMenu';
import { ScrollProgress } from '../ScrollProgress/ScrollProgress';
import { SiteFooter } from '../SiteFooter/SiteFooter';
import { SiteHeader } from '../SiteHeader/SiteHeader';
import './WelcomeScreen.scss';

interface WelcomeScreenProps {
  active: boolean;
}

export function WelcomeScreen({ active }: WelcomeScreenProps) {
  const [language, setLanguage] = useState<Language>('RU');
  const [searchOpen, setSearchOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [query, setQuery] = useState('');
  const closeQr = useCallback(() => setQrOpen(false), []);

  const copy = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  return (
    <div className={`welcome${active ? ' welcome--active' : ''}`}>
      <AmbientBackground />
      <div className="texture-overlay" aria-hidden="true" />
      <ScrollProgress />

      <SiteHeader
        active={active}
        language={language}
        onLanguageChange={setLanguage}
        searchOpen={searchOpen}
        onSearchToggle={() => setSearchOpen((open) => !open)}
        onQrClick={() => setQrOpen(true)}
        qrLabel={copy.qrLabel}
        navMenu={copy.navMenu}
        navContacts={copy.navContacts}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder={copy.searchPlaceholder}
      />

      <main className="welcome__main">
        <Hero copy={copy} active={active} />
        <MenuSection copy={copy} query={query} active={active} />
      </main>

      <SiteFooter copy={copy} />

      <AnimatePresence>{qrOpen && <QrMenu copy={copy} onClose={closeQr} />}</AnimatePresence>
    </div>
  );
}
