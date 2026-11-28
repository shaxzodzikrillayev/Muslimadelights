import cakeRose from '../assets/food/cake-rose.jpg';
import cakeChocolate from '../assets/food/cake-chocolate.jpg';
import dessertIcecream from '../assets/food/dessert-icecream.jpg';
import dessertCookies from '../assets/food/dessert-cookies.jpg';
import dessertPanna from '../assets/food/dessert-panna.jpg';
import pastryCroissant from '../assets/food/pastry-croissant.jpg';
import pastryCupcake from '../assets/food/pastry-cupcake.jpg';
import drinkTea from '../assets/food/drink-tea.jpg';
import drinkLemonade from '../assets/food/drink-lemonade.jpg';
import coffeeTurkish from '../assets/food/coffee-turkish.jpg';
import coffeeLatte from '../assets/food/coffee-latte.jpg';
import coffeeBlack from '../assets/food/coffee-black.jpg';
import specialTea from '../assets/food/special-tea.jpg';
import celebrationCake from '../assets/images/dessert-cake.jpg';
import macarons from '../assets/images/dessert-macarons.jpg';
import dessertSelection from '../assets/images/dessert-selection.jpg';
import type { MenuCategory } from './menu';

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
    image: cakeRose,
    imageAlt: 'Rose and pistachio cake',
    badge: 'Popular',
  },
  {
    id: 'cake-velvet',
    name: 'Chocolate Velvet Cake',
    description: 'Dark chocolate, silken ganache and gold-dusted cream.',
    price: 175000,
    category: 'Cakes',
    image: cakeChocolate,
    imageAlt: 'Rich chocolate cake',
    badge: 'Best Seller',
  },
  {
    id: 'cake-celebration',
    name: 'Signature Celebration Cake',
    description: 'Vanilla-bean cream, seasonal berries and floral piping.',
    price: 240000,
    category: 'Cakes',
    image: celebrationCake,
    imageAlt: 'Celebration cake with berries',
    badge: 'Special',
  },
  { id: 'dessert-macarons', name: 'French Macarons', description: 'Delicate almond shells with rose and salted caramel.', price: 95000, category: 'Desserts', image: macarons, imageAlt: 'French macarons', badge: 'Popular' },
  { id: 'dessert-panna', name: 'Rosewater Panna Cotta', description: 'Silky cream with rosewater, berries and almonds.', price: 78000, category: 'Desserts', image: dessertPanna, imageAlt: 'Panna cotta', badge: 'New' },
  { id: 'dessert-icecream', name: 'Pistachio Gelato', description: 'Slow-churned gelato with roasted pistachios.', price: 65000, category: 'Desserts', image: dessertIcecream, imageAlt: 'Pistachio gelato' },
  { id: 'pastry-croissant', name: 'Butter Croissant', description: 'Hand-laminated golden crust and airy butter centre.', price: 42000, category: 'Pastries', image: pastryCroissant, imageAlt: 'Butter croissants', badge: 'Best Seller' },
  { id: 'pastry-cupcake', name: 'Vanilla Bean Cupcake', description: 'Vanilla cupcake with mascarpone cream and gold leaf.', price: 48000, category: 'Pastries', image: pastryCupcake, imageAlt: 'Vanilla cupcake', badge: 'New' },
  { id: 'pastry-cookies', name: 'Almond Butter Cookies', description: 'Golden almond shortbread with a soft centre.', price: 55000, category: 'Pastries', image: dessertCookies, imageAlt: 'Almond cookies' },
  { id: 'drink-lemonade', name: 'Rose Lemonade', description: 'Lemon, rose syrup and sparkling water over ice.', price: 38000, category: 'Drinks', image: drinkLemonade, imageAlt: 'Rose lemonade', badge: 'Special' },
  { id: 'drink-tea', name: 'Saffron Iced Tea', description: 'Fragrant saffron and citrus tea poured over ice.', price: 35000, category: 'Drinks', image: drinkTea, imageAlt: 'Iced tea', badge: 'New' },
  { id: 'coffee-turkish', name: 'Turkish Coffee', description: 'Finely ground coffee slowly brewed in a cezve.', price: 45000, category: 'Coffee', image: coffeeTurkish, imageAlt: 'Turkish coffee', badge: 'Popular' },
  { id: 'coffee-flat', name: 'Honey Flat White', description: 'Velvety microfoam with a ribbon of local honey.', price: 52000, category: 'Coffee', image: coffeeLatte, imageAlt: 'Flat white coffee', badge: 'Best Seller' },
  { id: 'coffee-black', name: 'Signature Black Coffee', description: 'Aromatic filter coffee with cocoa and dried fruit.', price: 38000, category: 'Coffee', image: coffeeBlack, imageAlt: 'Black coffee' },
  { id: 'special-platter', name: 'Dessert Platter', description: 'Miniature cakes, macarons and pastries for sharing.', price: 165000, category: 'Special Offers', image: dessertSelection, imageAlt: 'Dessert platter', badge: 'Special' },
  { id: 'special-tea', name: 'Afternoon Tea Set', description: 'Two premium blends, pastries and rose petal preserves.', price: 120000, category: 'Special Offers', image: specialTea, imageAlt: 'Afternoon tea set', badge: 'New' },
  { id: 'special-tasting', name: "Chef's Tasting", description: 'Four signature creations in a progressive tasting.', price: 210000, category: 'Special Offers', image: celebrationCake, imageAlt: 'Chef tasting desserts', badge: 'Special' },
];

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat('uz-UZ').format(value).replace(',', ' ')} UZS`;
}
