import { motion, useReducedMotion } from 'framer-motion';
import { CATEGORIES, type Category } from '../../data/menu';
import './CategoryNav.scss';

const EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface CategoryNavProps {
  active: Category;
  labels: Record<Category, string>;
  onChange: (category: Category) => void;
}

export function CategoryNav({ active, labels, onChange }: CategoryNavProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <nav className="category-nav" aria-label="Menu categories">
      <div className="category-nav__track">
        {CATEGORIES.map((category) => {
          const isActive = category === active;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`category-nav__item${isActive ? ' category-nav__item--active' : ''}`}
              onClick={() => onChange(category)}
            >
              {isActive && (
                <motion.span
                  className="category-nav__active"
                  layoutId="hb-category-active"
                  transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE_SOFT }}
                />
              )}
              <span>{labels[category]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
