import type { MenuCategory } from './menu';

// Only user-provided real photos from src/assets/images.
import userImage1 from '../assets/images/image.png';
import userImage2 from '../assets/images/image copy.png';
import userImage3 from '../assets/images/image copy 2.png';
import userImage4 from '../assets/images/image copy 3.png';

const USER_IMAGES = [userImage1, userImage2, userImage3, userImage4] as const;

export const FOOD_BADGES = ['Popular', 'New', 'Best Seller', 'Special'] as const;
export type FoodBadge = (typeof FOOD_BADGES)[number];

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  imageAlt: string;
  badge?: FoodBadge;
}

export const FOOD_ITEMS: readonly FoodItem[] = [
  {
    id: 'cake-rose',
    name: 'Rose & Pistachio Cake',
    description: 'Tender vanilla sponge with rose cream and pistachio.',
    price: 185000,
    category: 'Cakes',
    image: USER_IMAGES[3],
    imageAlt: 'Rose and pistachio cake',
    badge: 'Popular',
  },
  {
    id: 'cake-velvet',
    name: 'Chocolate Velvet Cake',
    description: 'Dark chocolate, silken ganache and gold-dusted cream.',
    price: 175000,
    category: 'Cakes',
    image: USER_IMAGES[0],
    imageAlt: 'Rich chocolate cake',
    badge: 'Best Seller',
  },
  {
    id: 'cake-celebration',
    name: 'Signature Celebration Cake',
    description: 'Vanilla-bean cream, seasonal berries and floral piping.',
    price: 240000,
    category: 'Cakes',
    image: USER_IMAGES[1],
    imageAlt: 'Celebration cake with berries',
    badge: 'Special',
  },
  {
    id: 'dessert-macarons',
    name: 'French Macarons',
    description: 'Delicate almond shells with rose and salted caramel.',
    price: 95000,
    category: 'Desserts',
    image: USER_IMAGES[2],
    imageAlt: 'French macarons',
    badge: 'Popular',
  },
  {
    id: 'dessert-panna',
    name: 'Rosewater Panna Cotta',
    description: 'Silky cream with rosewater, berries and almonds.',
    price: 78000,
    category: 'Desserts',
    image: USER_IMAGES[3],
    imageAlt: 'Panna cotta',
    badge: 'New',
  },
  {
    id: 'dessert-icecream',
    name: 'Pistachio Gelato',
    description: 'Slow-churned gelato with roasted pistachios.',
    price: 65000,
    category: 'Desserts',
    image: USER_IMAGES[0],
    imageAlt: 'Pistachio gelato',
  },
  {
    id: 'pastry-croissant',
    name: 'Butter Croissant',
    description: 'Hand-laminated golden crust and airy butter centre.',
    price: 42000,
    category: 'Pastries',
    image: USER_IMAGES[1],
    imageAlt: 'Butter croissants',
    badge: 'Best Seller',
  },
  {
    id: 'pastry-cupcake',
    name: 'Vanilla Bean Cupcake',
    description: 'Vanilla cupcake with mascarpone cream and gold leaf.',
    price: 48000,
    category: 'Pastries',
    image: USER_IMAGES[2],
    imageAlt: 'Vanilla cupcake',
    badge: 'New',
  },
  {
    id: 'pastry-cookies',
    name: 'Almond Butter Cookies',
    description: 'Golden almond shortbread with a soft centre.',
    price: 55000,
    category: 'Pastries',
    image: USER_IMAGES[3],
    imageAlt: 'Almond cookies',
  },
  {
    id: 'drink-lemonade',
    name: 'Rose Lemonade',
    description: 'Lemon, rose syrup and sparkling water over ice.',
    price: 38000,
    category: 'Drinks',
    image: USER_IMAGES[0],
    imageAlt: 'Rose lemonade',
    badge: 'Special',
  },
  {
    id: 'drink-tea',
    name: 'Saffron Iced Tea',
    description: 'Fragrant saffron and citrus tea poured over ice.',
    price: 35000,
    category: 'Drinks',
    image: USER_IMAGES[1],
    imageAlt: 'Iced tea',
    badge: 'New',
  },
  {
    id: 'coffee-turkish',
    name: 'Turkish Coffee',
    description: 'Finely ground coffee slowly brewed in a cezve.',
    price: 45000,
    category: 'Coffee',
    image: USER_IMAGES[2],
    imageAlt: 'Turkish coffee',
    badge: 'Popular',
  },
  {
    id: 'coffee-flat',
    name: 'Honey Flat White',
    description: 'Velvety microfoam with a ribbon of local honey.',
    price: 52000,
    category: 'Coffee',
    image: USER_IMAGES[3],
    imageAlt: 'Flat white coffee',
    badge: 'Best Seller',
  },
  {
    id: 'coffee-black',
    name: 'Signature Black Coffee',
    description: 'Aromatic filter coffee with cocoa and dried fruit.',
    price: 38000,
    category: 'Coffee',
    image: USER_IMAGES[0],
    imageAlt: 'Black coffee',
  },
  {
    id: 'special-platter',
    name: 'Dessert Platter',
    description: 'Miniature cakes, macarons and pastries for sharing.',
    price: 165000,
    category: 'Special Offers',
    image: USER_IMAGES[1],
    imageAlt: 'Dessert platter',
    badge: 'Special',
  },
  {
    id: 'special-tea',
    name: 'Afternoon Tea Set',
    description: 'Two premium blends, pastries and rose petal preserves.',
    price: 120000,
    category: 'Special Offers',
    image: USER_IMAGES[2],
    imageAlt: 'Afternoon tea set',
    badge: 'New',
  },
  {
    id: 'special-tasting',
    name: "Chef's Tasting",
    description: 'Four signature creations in a progressive tasting.',
    price: 210000,
    category: 'Special Offers',
    image: USER_IMAGES[3],
    imageAlt: "Chef's tasting desserts",
    badge: 'Special',
  },
];

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat('uz-UZ').format(value).replace(',', ' ')} UZS`;
}
