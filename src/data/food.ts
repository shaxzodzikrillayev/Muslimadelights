import type { MenuCategory } from './menu';

// Locally stored photography. Every product has its own real image,
// so the catalog never depends on third-party or temporary links.
const productImages = import.meta.glob<string>('../assets/images/products/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const image = (file: string): string =>
  productImages[`../assets/images/products/${file}.jpg`] ??
  productImages[`../assets/images/products/${file}.png`] ??
  '';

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
  // ── Bakery ─────────────────────────────────────────────────────────────────
  {
    id: 'croissant',
    name: 'Круасан',
    description: 'Слоёный круасан с хрустящей корочкой и нежной масляной серединой.',
    price: 12000,
    category: 'Pastries',
    image: image('kruasan'),
    imageAlt: 'Свежеиспечённый круасан',
    badge: 'Popular',
  },
  {
    id: 'vatrushka',
    name: 'Ватрушка',
    description: 'Пышная сдобная булочка с нежной творожной начинкой.',
    price: 10000,
    category: 'Pastries',
    image: image('vatriujka'),
    imageAlt: 'Ватрушка с творожной начинкой',
  },
  {
    id: 'pie',
    name: 'Пирог',
    description: 'Домашний пирог с золотистой корочкой и сочной начинкой.',
    price: 12000,
    category: 'Pastries',
    image: image('pirog'),
    imageAlt: 'Домашний пирог',
  },
  {
    id: 'sausage-bun',
    name: 'Сосиска в булочке',
    description: 'Горячая сосиска в мягкой свежей булочке.',
    price: 12000,
    category: 'Pastries',
    image: image('sosiskabulochka'),
    imageAlt: 'Сосиска в булочке',
  },
  {
    id: 'grilled-sausage',
    name: 'Сосиска (пишган)',
    description: 'Сочная сосиска, приготовленная на гриле.',
    price: 5000,
    category: 'Pastries',
    image: image('sosiska'),
    imageAlt: 'Сосиски на гриле',
  },
  {
    id: 'blini-cottage',
    name: 'Блинчик творогли',
    description: 'Сырники с нежным творогом — завтрак, который хочется повторить.',
    price: 10000,
    category: 'Pastries',
    image: image('tvorog'),
    imageAlt: 'Творожные блинчики',
  },

  // ── National bakes ─────────────────────────────────────────────────────────
  {
    id: 'samsa-meat',
    name: 'Сомса гуштли',
    description: 'Классическая сомса с пряным фаршем и румяным тестом.',
    price: 12000,
    category: 'National',
    image: image('meatsomsa'),
    imageAlt: 'Сомса с мясом',
    badge: 'Best Seller',
  },
  {
    id: 'samsa-chicken',
    name: 'Сомса товукли',
    description: 'Сомса с сочной куриной начинкой и румяным тестом.',
    price: 12000,
    category: 'National',
    image: image('tovusomsa'),
    imageAlt: 'Сомса с курицей',
    badge: 'New',
  },

  // ── Fruits ─────────────────────────────────────────────────────────────────
  {
    id: 'orange-africa',
    name: 'Апельсин Африка (1 кг)',
    description: 'Сочные апельсины с ярким сладко-кислым вкусом.',
    price: 51000,
    category: 'Fruits',
    image: image('orange'),
    imageAlt: 'Свежие апельсины',
  },
  {
    id: 'apple-golden',
    name: 'Олма Голден (1 кг)',
    description: 'Хрустящие золотистые яблоки с медовой сладостью.',
    price: 42500,
    category: 'Fruits',
    image: image('golden'),
    imageAlt: 'Яблоки Голден',
  },
  {
    id: 'apple-semerinka',
    name: 'Олма Семеренка (1 кг)',
    description: 'Красные яблоки с насыщенным вкусом и сочной мякотью.',
    price: 34500,
    category: 'Fruits',
    image: image('semaerenka'),
    imageAlt: 'Красные яблоки Семеренка',
  },

  // ── Groceries ──────────────────────────────────────────────────────────────
  {
    id: 'egg',
    name: 'Тухум (яйцо)',
    description: 'Свежие куриные яйца, отборные и аккуратно упакованные.',
    price: 3000,
    category: 'Groceries',
    image: image('egg'),
    imageAlt: 'Свежие яйца',
  },

  // ── Dishes ─────────────────────────────────────────────────────────────────
  {
    id: 'pizza',
    name: 'Пицца',
    description: 'Пицца с расплавленным сыром, томатами и свежей зеленью.',
    price: 12000,
    category: 'Dishes',
    image: image('pizza'),
    imageAlt: 'Свежеиспечённая пицца',
    badge: 'Popular',
  },

  // ── Sides ──────────────────────────────────────────────────────────────────
  {
    id: 'buckwheat',
    name: 'Гречка',
    description: 'Рассыпчатая гречка — простой и полезный гарнир.',
    price: 14000,
    category: 'Sides',
    image: image('grechka'),
    imageAlt: 'Гречневая каша',
  },
  {
    id: 'rice',
    name: 'Рис',
    description: 'Воздушный отварной рис с нежной текстурой.',
    price: 16000,
    category: 'Sides',
    image: image('rice'),
    imageAlt: 'Отварной рис',
  },

  // ── Instant noodles ────────────────────────────────────────────────────────
  {
    id: 'buldak-carbo-big-bowl',
    name: 'Buldak Carbo (Большая чаша / Big Bowl 105 г)',
    description: 'Острая лапша с нежным карбонара-соусом в большой чаше.',
    price: 42000,
    category: 'Noodles',
    image: image('buldak-carbo-big-bowl'),
    imageAlt: 'Buldak Carbo Big Bowl 105 г',
    badge: 'New',
  },
  {
    id: 'buldak-carbo-cup',
    name: 'Buldak Carbo (Стакан 70 г)',
    description: 'Тот же любимый вкус карбонара в удобном стакане.',
    price: 36000,
    category: 'Noodles',
    image: image('buldak-carbo-cup'),
    imageAlt: 'Buldak Carbo стакан 70 г',
  },
  {
    id: 'buldak-hot-chicken-big-bowl',
    name: 'Buldak Hot Chicken Flavor (Большая чаша / Big Bowl 105 г)',
    description: 'Классическая острая лапша с куриным вкусом в большой чаше.',
    price: 42000,
    category: 'Noodles',
    image: image('buldak-hot-chicken-big-bowl'),
    imageAlt: 'Buldak Hot Chicken Big Bowl 105 г',
  },
  {
    id: 'buldak-cheese-cup',
    name: 'Buldak Cheese (Стакан 70 г)',
    description: 'Пикантная лапша с насыщенным сырным соусом в стакане.',
    price: 36000,
    category: 'Noodles',
    image: image('buldak-cheese-cup'),
    imageAlt: 'Buldak Cheese стакан 70 г',
  },
  {
    id: 'samyang-chacharoni',
    name: 'Samyang Chacharoni Spicy Blackbean Sauce (Пачка 140 г)',
    description: 'Густая лапша с острым соусом из чёрных соевых бобов.',
    price: 34000,
    category: 'Noodles',
    image: image('samyang-chacharoni'),
    imageAlt: 'Samyang Chacharoni 140 г',
  },
  {
    id: 'nongshim-chapagetti',
    name: 'Nongshim Chapagetti (Пачка 140 г)',
    description: 'Корейская лапша в стиле чхаджанмён с мягким соусом из соевых бобов.',
    price: 34000,
    category: 'Noodles',
    image: image('nongshim-chapagetti'),
    imageAlt: 'Nongshim Chapagetti 140 г',
  },
  {
    id: 'buldak-3x-spicy',
    name: 'Buldak 3x Spicy Hot Chicken Flavor (Пачка 145 г)',
    description: 'Тройная острота для тех, кто любит по-настоящему острые блюда.',
    price: 31000,
    category: 'Noodles',
    image: image('buldak-3x-spicy'),
    imageAlt: 'Buldak 3x Spicy 145 г',
  },
  {
    id: 'nongshim-shin-tom-yum',
    name: 'Nongshim Shin Ramyun Tom Yum Flavour / Jay Fai (Пачка 123 г)',
    description: 'Слияние корейского Shin Ramyun и тайского том-яма от шефа Jay Fai.',
    price: 30000,
    category: 'Noodles',
    image: image('nongshim-shin-tom-yum'),
    imageAlt: 'Nongshim Shin Tom Yum Jay Fai 123 г',
  },
  {
    id: 'buldak-carbonara-pack',
    name: 'Buldak Carbonara (Пачка 130 г)',
    description: 'Классическая Buldak Carbonara в удобной пачке для дома.',
    price: 31000,
    category: 'Noodles',
    image: image('buldak-carbonara-pack'),
    imageAlt: 'Buldak Carbonara пачка 130 г',
  },
  {
    id: 'buldak-quattro-cheese-pack',
    name: 'Buldak Quattro Cheese (Пачка 145 г)',
    description: 'Четыре вида сыра и фирменная острота в каждой пачке.',
    price: 31000,
    category: 'Noodles',
    image: image('buldak-quattro-cheese-pack'),
    imageAlt: 'Buldak Quattro Cheese 145 г',
  },
];

export function formatPrice(value: number): string {
  const formatted = new Intl.NumberFormat('ru-RU').format(value).replace(/\u00a0/g, ' ');
  return `${formatted} сум`;
}
