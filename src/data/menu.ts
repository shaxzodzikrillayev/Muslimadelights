export const CATEGORIES = [
  'All',
  'Pastries',
  'National',
  'Fruits',
  'Groceries',
  'Noodles',
  'Dishes',
  'Sides',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type MenuCategory = Exclude<Category, 'All'>;
