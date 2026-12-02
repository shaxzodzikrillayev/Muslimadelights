import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { formatPrice, type FoodItem } from '../../data/food';
import './FoodModal.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FoodModalProps {
  item: FoodItem;
  onClose: () => void;
  priceLabel: string;
  priceFallback: string;
  modalNote: string;
}

export function FoodModal({ item, onClose, priceLabel, priceFallback, modalNote }: FoodModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const badgeClass = item.badge ? item.badge.toLowerCase().replace(/\s+/g, '-') : '';
  const titleId = `food-modal-title-${item.id}`;
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.6,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_LUX,
    },
  });

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const handleOutside = (event: PointerEvent) => {
      if ((event.target as HTMLElement).classList.contains('food-modal')) onClose();
    };
    window.addEventListener('pointerdown', handleOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handleOutside);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="food-modal"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="food-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 26, scale: prefersReducedMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 18, scale: prefersReducedMotion ? 1 : 0.97 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: EASE_LUX }}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="food-modal__close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="food-modal__media">
          <motion.img
            src={item.image}
            alt={item.imageAlt}
            initial={{ scale: prefersReducedMotion ? 1 : 1.08, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: EASE_LUX }}
          />
          {item.badge && (
            <span className={`food-modal__badge food-modal__badge--${badgeClass}`}>
              {item.badge}
            </span>
          )}
          <span className="food-modal__media-note" aria-hidden="true">
            ✦
          </span>
        </div>

        <div className="food-modal__content">
          <motion.p className="eyebrow food-modal__category" {...reveal(0.08)}>
            {item.category}
          </motion.p>
          <motion.h2 id={titleId} className="display-title food-modal__title" {...reveal(0.14)}>
            {item.name}
          </motion.h2>
          <motion.div className="food-modal__ornament" aria-hidden="true" {...reveal(0.2)}>
            <span />
            <i />
            <span />
          </motion.div>
          <motion.p className="food-modal__description" {...reveal(0.26)}>
            {item.description}
          </motion.p>

          <motion.div className="food-modal__price-block" {...reveal(0.32)}>
            <span>{priceLabel}</span>
            <strong>{formatPrice(item.price, priceFallback)}</strong>
          </motion.div>

          <motion.p className="food-modal__note" {...reveal(0.38)}>
            <Sparkles size={13} strokeWidth={1.4} aria-hidden="true" />
            {modalNote}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
