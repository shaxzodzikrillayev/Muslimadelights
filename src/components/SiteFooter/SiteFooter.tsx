import { motion, useReducedMotion } from 'framer-motion';
import { Clock3, Mail, Phone, Send } from 'lucide-react';
import { BRAND } from '../../data/brand';
import type { UIStrings } from '../../data/i18n';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import './SiteFooter.scss';

interface SiteFooterProps {
  copy: UIStrings;
}

export function SiteFooter({ copy }: SiteFooterProps) {
  const reduced = Boolean(useReducedMotion());
  const reveal = {
    initial: { opacity: 0, y: reduced ? 0 : 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <motion.footer className="site-footer" id="contact" {...reveal}>
      <div className="site-footer__inner container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <BrandLogo idPrefix="hb-footer" showTagline />
          </div>

          <div className="site-footer__links">
            <div className="site-footer__group">
              <h3>{copy.footerVisit}</h3>
              <span><Send size={14} aria-hidden="true" /> @Werik89</span>
              <span><Send size={14} aria-hidden="true" /> @muslim2882</span>
            </div>

            <div className="site-footer__group">
              <h3>{copy.footerContact}</h3>
              <span><Mail size={14} aria-hidden="true" /> {copy.footerEmail}</span>
              <span><Phone size={14} aria-hidden="true" /> {copy.footerPhone}</span>
              <span><Phone size={14} aria-hidden="true" /> +998 94 676 04 04</span>
            </div>

            <div className="site-footer__group">
              <h3>{copy.footerHours}</h3>
              <span><Clock3 size={14} aria-hidden="true" /> {copy.footerHoursValue}</span>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span />
          <p>© {new Date().getFullYear()} {BRAND.name}. {copy.footerRights}</p>
          <span />
        </div>
      </div>
    </motion.footer>
  );
}
