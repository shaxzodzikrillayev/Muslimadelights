import { motion, useReducedMotion, type Variants } from 'framer-motion';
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
  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.1,
        delayChildren: reduced ? 0 : 0.08,
      },
    },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.footer
      className="site-footer"
      id="contact"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={container}
    >
      <motion.div className="site-footer__inner container" variants={container}>
        <motion.div className="site-footer__top" variants={container}>
          <motion.div className="site-footer__brand" variants={item}>
            <BrandLogo idPrefix="hb-footer" showTagline />
          </motion.div>

          <motion.div className="site-footer__links" variants={container}>
            <motion.div className="site-footer__group" variants={item}>
              <h3>{copy.footerVisit}</h3>
              <span><Send size={14} aria-hidden="true" /> @Werik89</span>
              <span><Send size={14} aria-hidden="true" /> @muslim2882</span>
            </motion.div>

            <motion.div className="site-footer__group" variants={item}>
              <h3>{copy.footerContact}</h3>
              <span><Mail size={14} aria-hidden="true" /> {copy.footerEmail}</span>
              <span><Phone size={14} aria-hidden="true" /> {copy.footerPhone}</span>
              <span><Phone size={14} aria-hidden="true" /> +998 94 676 04 04</span>
            </motion.div>

            <motion.div className="site-footer__group" variants={item}>
              <h3>{copy.footerHours}</h3>
              <span><Clock3 size={14} aria-hidden="true" /> {copy.footerHoursValue}</span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="site-footer__bottom" variants={item}>
          <span />
          <p>© {new Date().getFullYear()} {BRAND.name}. {copy.footerRights}</p>
          <span />
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}
