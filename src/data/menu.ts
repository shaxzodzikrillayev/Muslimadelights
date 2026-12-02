export const CATEGORIES = [
  'All',
  'Pastries',
  'Desserts',
  'National',
  'FastFood',
  'Dishes',
  'Sides',
  'Fruits',
  'Groceries',
  'Drinks',
  'Noodles',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type MenuCategory = Exclude<Category, 'All'>;
