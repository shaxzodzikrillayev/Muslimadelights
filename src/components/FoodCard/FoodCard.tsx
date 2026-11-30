import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice, type FoodItem } from '../../data/food';
import './FoodCard.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FoodCardProps {
  item: FoodItem;
  index: number;
  revealed: boolean;
  onSelect: (item: FoodItem) => void;
}

export function FoodCard({ item, index, revealed, onSelect }: FoodCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const badgeClass = item.badge ? item.badge.toLowerCase().replace(/\s+/g, '-') : '';

  return (
    <motion.article
      className="food-card"
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.035, 0.3),
        ease: EASE_LUX,
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
    >
      <button
        type="button"
        className="food-card__button"
        onClick={() => onSelect(item)}
        aria-label={`${item.name} — ${formatPrice(item.price)}`}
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
            <span className="food-card__price">{formatPrice(item.price)}</span>
            <span className="food-card__details" aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={1.7} />
            </span>
          </span>
        </span>
      </button>
    </motion.article>
  );
}
