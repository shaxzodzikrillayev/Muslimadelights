export const CATEGORIES = [
  'All',
  'Pastries',
  'Desserts',
  'National',
  'Fruits',
  'Groceries',
  'Noodles',
  'Dishes',
  'Sides',
  'Drinks',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type MenuCategory = Exclude<Category, 'All'>;
