import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CATEGORIES, type Category } from '../../data/menu';
import './CategoryNav.scss';

interface CategoryNavProps {
  active: Category;
  labels: Record<Category, string>;
  onChange: (category: Category) => void;
}

export function CategoryNav({ active, labels, onChange }: CategoryNavProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const navRef = useRef<HTMLElement>(null);

  // Keep the selected tab comfortably inside the horizontal rail on small screens.
  useEffect(() => {
    const nav = navRef.current;
    const activeItem = nav?.querySelector<HTMLElement>('[data-active="true"]');
    if (!nav || !activeItem) return;

    const left = activeItem.offsetLeft - (nav.clientWidth - activeItem.clientWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, left),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [active, prefersReducedMotion]);

  return (
    <nav className="category-nav" aria-label="Menu categories" ref={navRef}>
      <div className="category-nav__track">
        {CATEGORIES.map((category) => {
          const isActive = category === active;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-active={isActive}
              className={`category-nav__item${isActive ? ' category-nav__item--active' : ''}`}
              onClick={() => onChange(category)}
            >
              {isActive && (
                <motion.span
                  className="category-nav__active"
                  layoutId="hb-category-active"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 32, mass: 0.7 }
                  }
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
