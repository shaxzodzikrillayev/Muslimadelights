import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FOOD_ITEMS, type FoodItem } from '../../data/food';
import type { UIStrings } from '../../data/i18n';
import { type Category } from '../../data/menu';
import { CategoryNav } from '../CategoryNav/CategoryNav';
import { FoodCard } from '../FoodCard/FoodCard';
import { FoodModal } from '../FoodModal/FoodModal';
import './MenuSection.scss';

const EASE_LUX: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MenuSectionProps {
  copy: UIStrings;
  query: string;
  active: boolean;
}

export function MenuSection({ copy, query, active }: MenuSectionProps) {
  const [category, setCategory] = useState<Category>('All');
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const gridFrameRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridFrameRef, { once: true, amount: 0.05 });
  const gridRevealed = active && gridInView;

  const closeModal = useCallback(() => setSelectedItem(null), []);

  // A global search should never be narrowed by a previously chosen category.
  useEffect(() => {
    if (query.trim()) setCategory('All');
  }, [query]);

  const filteredItems = useMemo(() => {
    const term = query.trim().toLowerCase();
    return FOOD_ITEMS.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery = !term || item.name.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const reveal = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.7,
      ease: EASE_LUX,
    },
  };

  return (
    <section className="menu-section" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <motion.div className="menu-section__header" {...reveal}>
          <div>
            <p className="eyebrow menu-section__eyebrow">{copy.menuEyebrow}</p>
            <h2 id="menu-title" className="display-title menu-section__title">
              {copy.menuTitle}
            </h2>
            <p className="menu-section__description">{copy.menuDescription}</p>
          </div>
          <motion.span
            key={filteredItems.length}
            className="menu-section__count"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_LUX }}
          >
            {copy.countLabel(filteredItems.length)}
          </motion.span>
        </motion.div>

        <motion.div {...reveal}>
          <CategoryNav active={category} labels={copy.categories} onChange={setCategory} />
        </motion.div>

        <div
          ref={gridFrameRef}
          className="menu-section__grid-frame"
          role="tabpanel"
          aria-label={copy.categories[category]}
        >
          <AnimatePresence mode="wait" initial={false}>
            {filteredItems.length > 0 ? (
              <motion.div
                key="grid"
                className="menu-section__grid"
                layout
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE_LUX }}
              >
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, index) => (
                    <FoodCard
                      key={item.id}
                      item={item}
                      index={index}
                      revealed={gridRevealed}
                      priceFallback={copy.priceTba}
                      onSelect={setSelectedItem}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="menu-section__empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              >
                <Sparkles size={22} strokeWidth={1.3} aria-hidden="true" />
                <p>{copy.emptyTitle}</p>
                <span>{copy.emptyText}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div className="menu-section__footer" {...reveal}>
          <span />
          <p>{copy.categoriesNote}</p>
          <span />
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <FoodModal
            key={selectedItem.id}
            item={selectedItem}
            onClose={closeModal}
            priceLabel={copy.priceLabel}
            priceFallback={copy.priceTba}
            modalNote={copy.modalNote}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
