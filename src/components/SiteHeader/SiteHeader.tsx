import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { LANGUAGES, type Language } from '../../data/i18n';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrolled } from '../../hooks/useScrolled';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import './SiteHeader.scss';

const EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SiteHeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  searchOpen: boolean;
  onSearchToggle: () => void;
  query: string;
  onQueryChange: (query: string) => void;
  searchPlaceholder: string;
}

export function SiteHeader({
  language,
  onLanguageChange,
  searchOpen,
  onSearchToggle,
  query,
  onQueryChange,
  searchPlaceholder,
}: SiteHeaderProps) {
  const scrolled = useScrolled(32);
  const isMobile = useMediaQuery('(max-width: 640px)');

  return (
    <header className={`site-header${scrolled ? ' site-header--compact' : ''}`}>
      <div className="site-header__inner container">
        <BrandLogo compact idPrefix="md-site-header" />

        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.div
              className={`site-header__search${isMobile ? ' site-header__search--mobile' : ''}`}
              initial={isMobile ? { opacity: 0, y: -8 } : { opacity: 0, width: 0 }}
              animate={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, width: 220 }}
              exit={isMobile ? { opacity: 0, y: -8 } : { opacity: 0, width: 0 }}
              transition={{ duration: 0.35, ease: EASE_SOFT }}
            >
              <Search size={14} strokeWidth={1.6} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                autoFocus
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="site-header__actions">
          <div className="language-switch" role="group" aria-label="Language">
            {LANGUAGES.map((item) => (
              <button
                key={item}
                type="button"
                className={`language-switch__button${
                  item === language ? ' language-switch__button--active' : ''
                }`}
                onClick={() => onLanguageChange(item)}
                aria-pressed={item === language}
              >
                {item === language && (
                  <motion.span
                    className="language-switch__active"
                    layoutId="md-language-active"
                    transition={{ duration: 0.4, ease: EASE_SOFT }}
                  />
                )}
                <span>{item}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="site-header__search-button"
            onClick={onSearchToggle}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
          >
            {searchOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Search size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
