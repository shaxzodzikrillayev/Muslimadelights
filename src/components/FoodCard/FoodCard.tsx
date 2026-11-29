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
    <motion.button
      type="button"
      className="food-card"
      onClick={() => onSelect(item)}
      aria-label={`View details for ${item.name}`}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
      animate={
        revealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: prefersReducedMotion ? 0 : 28 }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.65,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.045, 0.35),
        ease: EASE_LUX,
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -7 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
    >
      <span className="food-card__image-wrap">
        <img
          className="food-card__image"
          src={item.image}
          alt={item.imageAlt}
          loading={index > 3 ? 'lazy' : 'eager'}
        />
        {item.badge && (
          <span className={`food-card__badge food-card__badge--${badgeClass}`}>
            {item.badge}
          </span>
        )}
        <span className="food-card__view" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </span>

      <span className="food-card__body">
        <span className="food-card__category">{item.category}</span>
        <span className="food-card__name">{item.name}</span>
        <span className="food-card__description">{item.description}</span>
        <span className="food-card__footer">
          <span className="food-card__price">{formatPrice(item.price)}</span>
          <span className="food-card__details">
            Details <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
          </span>
        </span>
      </span>
    </motion.button>
  );
}
