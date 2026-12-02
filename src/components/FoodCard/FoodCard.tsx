import { forwardRef, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice, type FoodItem } from '../../data/food';
import './FoodCard.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FoodCardProps {
  item: FoodItem;
  index: number;
  revealed: boolean;
  priceFallback: string;
  onSelect: (item: FoodItem) => void;
}

export const FoodCard = forwardRef<HTMLElement, FoodCardProps>(function FoodCard(
  { item, index, revealed, priceFallback, onSelect },
  ref,
) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const badgeClass = item.badge ? item.badge.toLowerCase().replace(/\s+/g, '-') : '';
  const rotateX = useSpring(0, { stiffness: 240, damping: 26, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 240, damping: 26, mass: 0.5 });

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(x * 5.5);
    rotateX.set(y * -4.5);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={ref}
      className="food-card"
      layout="position"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
      exit={{
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 0.94,
        y: prefersReducedMotion ? 0 : 12,
        transition: { duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_LUX },
      }}
      transition={{
        layout: { type: 'spring', stiffness: 260, damping: 30, mass: 0.7 },
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.035, 0.3),
        ease: EASE_LUX,
      }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
    >
      <button
        type="button"
        className="food-card__button"
        onClick={() => onSelect(item)}
        aria-label={`${item.name} — ${formatPrice(item.price, priceFallback)}`}
      >
        <span className="food-card__body">
          <span className="food-card__category">{item.category}</span>
          <span className="food-card__name">{item.name}</span>

          <span className="food-card__image-wrap">
            <img
              className="food-card__image"
              src={item.image}
              alt={item.imageAlt}
              loading={index > 3 ? 'lazy' : 'eager'}
              decoding="async"
            />
            <span className="food-card__shine" aria-hidden="true" />
            {item.badge && (
              <span className={`food-card__badge food-card__badge--${badgeClass}`}>
                {item.badge}
              </span>
            )}
            <span className="food-card__view" aria-hidden="true">
              <ArrowUpRight size={17} strokeWidth={1.7} />
            </span>
          </span>

          <span className="food-card__description">{item.description}</span>
          <span className="food-card__footer">
            <span className="food-card__price">{formatPrice(item.price, priceFallback)}</span>
            <span className="food-card__details" aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={1.7} />
            </span>
          </span>
        </span>
      </button>
    </motion.article>
  );
});
