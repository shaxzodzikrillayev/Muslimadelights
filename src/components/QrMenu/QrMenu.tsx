import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { QrCode, X } from 'lucide-react';
import type { UIStrings } from '../../data/i18n';
import './QrMenu.scss';

interface QrMenuProps {
  copy: UIStrings;
  onClose: () => void;
}

// One permanent QR code for the current site address: it is generated once
// per visit and reused every time the menu is opened.
let cachedQr: { url: string; src: string } | null = null;

function getQr(): { url: string; src: string } {
  if (!cachedQr) {
    const url = `${window.location.origin}${window.location.pathname}`;
    cachedQr = {
      url,
      src: `https://api.qrserver.com/v1/create-qr-code/?size=224x224&margin=8&color=493021&bgcolor=F5EBDD&data=${encodeURIComponent(url)}`,
    };
  }
  return cachedQr;
}

export function QrMenu({ copy, onClose }: QrMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { url, src: qrSrc } = getQr();
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.55,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const onOutside = (event: PointerEvent) => {
      if ((event.target as HTMLElement).classList.contains('qr-menu')) onClose();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onOutside);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="qr-menu"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="qr-menu__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-menu-title"
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24, scale: prefersReducedMotion ? 1 : 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 16, scale: prefersReducedMotion ? 1 : 0.97 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <button ref={closeRef} type="button" className="qr-menu__close" onClick={onClose} aria-label="Close QR menu">
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <motion.span className="qr-menu__icon" aria-hidden="true" {...reveal(0.06)}>
          <QrCode size={18} strokeWidth={1.4} />
        </motion.span>
        <motion.h2 id="qr-menu-title" className="display-title qr-menu__title" {...reveal(0.12)}>
          {copy.qrTitle}
        </motion.h2>
        <motion.div
          className="qr-menu__code"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: prefersReducedMotion ? 0 : 0.2 }}
        >
          <img src={qrSrc} alt={copy.qrTitle} width={224} height={224} />
        </motion.div>
        <motion.p className="qr-menu__hint" {...reveal(0.28)}>
          {copy.qrHint}
        </motion.p>
        <motion.span className="qr-menu__url" {...reveal(0.34)}>{url}</motion.span>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
