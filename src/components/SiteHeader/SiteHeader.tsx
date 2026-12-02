import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { QrCode, Search, X } from 'lucide-react';
import { LANGUAGES, type Language } from '../../data/i18n';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrolled } from '../../hooks/useScrolled';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import './SiteHeader.scss';

const EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SiteHeaderProps {
  active: boolean;
  language: Language;
  onLanguageChange: (language: Language) => void;
  searchOpen: boolean;
  onSearchToggle: () => void;
  onQrClick: () => void;
  qrLabel: string;
  query: string;
  onQueryChange: (query: string) => void;
  searchPlaceholder: string;
  navMenu: string;
  navContacts: string;
}

export function SiteHeader({
  active,
  language,
  onLanguageChange,
  searchOpen,
  onSearchToggle,
  onQrClick,
  qrLabel,
  query,
  onQueryChange,
  searchPlaceholder,
  navMenu,
  navContacts,
}: SiteHeaderProps) {
  const scrolled = useScrolled(32);
  const isMobile = useMediaQuery('(max-width: 640px)');
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <motion.header
      className={`site-header${scrolled ? ' site-header--compact' : ''}`}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -24 }}
      animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : -24 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: EASE_SOFT }}
    >
      <div className="site-header__inner container">
        <BrandLogo compact idPrefix="hb-site-header" />

        <nav className="site-header__nav" aria-label={navMenu}>
          <a href="#menu">{navMenu}</a>
          <a href="#contact">{navContacts}</a>
        </nav>

        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.div
              className={`site-header__search${isMobile ? ' site-header__search--mobile' : ''}`}
              initial={isMobile ? { opacity: 0, y: -8 } : { opacity: 0, width: 0 }}
              animate={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, width: 220 }}
              exit={isMobile ? { opacity: 0, y: -8 } : { opacity: 0, width: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE_SOFT }}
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
              <AnimatePresence>
                {query && (
                  <motion.button
                    type="button"
                    className="site-header__clear"
                    onClick={() => onQueryChange('')}
                    aria-label="Clear search"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                  >
                    <X size={12} strokeWidth={1.8} aria-hidden="true" />
                  </motion.button>
                )}
              </AnimatePresence>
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
                    layoutId="hb-language-active"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32, mass: 0.65 }
                    }
                  />
                )}
                <span>{item}</span>
              </button>
            ))}
          </div>

          <motion.button
            type="button"
            className="site-header__qr-button"
            onClick={onQrClick}
            aria-label={qrLabel}
            title={qrLabel}
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          >
            <QrCode size={18} strokeWidth={1.5} aria-hidden="true" />
          </motion.button>

          <button
            type="button"
            className="site-header__search-button"
            onClick={onSearchToggle}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={searchOpen ? 'close' : 'open'}
                className="site-header__search-icon"
                aria-hidden="true"
                initial={{
                  opacity: 0,
                  scale: 0.65,
                  rotate: prefersReducedMotion ? 0 : searchOpen ? -80 : 80,
                }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{
                  opacity: 0,
                  scale: 0.65,
                  rotate: prefersReducedMotion ? 0 : searchOpen ? 80 : -80,
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EASE_SOFT }}
              >
                {searchOpen ? (
                  <X size={18} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Search size={18} strokeWidth={1.5} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
