export const CATEGORIES = [
  'All',
  'Cakes',
  'Desserts',
  'Pastries',
  'Drinks',
  'Coffee',
  'Special Offers',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type MenuCategory = Exclude<Category, 'All'>;
