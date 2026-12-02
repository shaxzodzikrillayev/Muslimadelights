import type { Category } from './menu';

export const LANGUAGES = ['RU', 'UZ', 'EN'] as const;
export type Language = (typeof LANGUAGES)[number];

function pluralizeRu(count: number, one: string, few: string, many: string) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

export interface UIStrings {
  heroEyebrow: string;
  heroTitle: string;
  heroTitleLead: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  heroButton: string;
  heroNote: string;
  menuEyebrow: string;
  menuTitle: string;
  menuDescription: string;
  categoriesNote: string;
  searchPlaceholder: string;
  qrLabel: string;
  qrTitle: string;
  qrHint: string;
  navMenu: string;
  navContacts: string;
  priceLabel: string;
  priceTba: string;
  modalNote: string;
  footerVisit: string;
  footerContact: string;
  footerHours: string;
  footerHoursValue: string;
  footerEmail: string;
  footerPhone: string;
  footerRights: string;
  countLabel: (count: number) => string;
  emptyTitle: string;
  emptyText: string;
  categories: Record<Category, string>;
}

export const UI_COPY: Record<Language, UIStrings> = {
  RU: {
    heroEyebrow: 'Домашняя пекарня · каждое утро',
    heroTitle: 'Вкус счастья в каждом кусочке',
    heroTitleLead: 'Вкус счастья',
    heroTitleAccent: 'в каждом кусочке',
    heroSubtitle: 'Свежая выпечка, национальные блюда и любимые вкусы — в одном меню.',
    heroButton: 'Открыть меню',
    heroNote: 'Готовим каждый день с заботой',
    menuEyebrow: 'Каталог',
    menuTitle: 'Выберите что-нибудь вкусное',
    menuDescription:
      'Ароматная выпечка, национальные блюда, свежие фрукты и лапша. Найдите любимое одним касанием.',
    categoriesNote: 'Все цены указаны в сумах',
    searchPlaceholder: 'Поиск по меню',
    qrLabel: 'Открыть QR-меню',
    qrTitle: 'Меню на телефоне',
    qrHint: 'Наведите камеру на код — каталог откроется на вашем телефоне.',
    navMenu: 'Меню',
    navContacts: 'Контакты',
    priceLabel: 'Цена',
    priceTba: 'Цена уточняется',
    modalNote: 'Готовим свежим каждый день',
    footerVisit: 'Мы в сети',
    footerContact: 'Контакты',
    footerHours: 'Часы работы',
    footerHoursValue: 'Ежедневно · 08:00 – 23:00',
    footerEmail: 'shaxzodzikrillayev19@gmail.com',
    footerPhone: '+998 90 806 28 82',
    footerRights: 'Все права защищены',
    countLabel: (count) =>
      `${count} ${pluralizeRu(count, 'товар', 'товара', 'товаров')}`,
    emptyTitle: 'Ничего не найдено',
    emptyText: 'Попробуйте другой запрос или выберите другую категорию.',
    categories: {
      All: 'Все',
      Pastries: 'Выпечка',
      Desserts: 'Десерты',
      National: 'Сомса и национальная выпечка',
      FastFood: 'Фаст-фуд',
      Fruits: 'Фрукты',
      Groceries: 'Продукты',
      Noodles: 'Лапша',
      Dishes: 'Блюда',
      Sides: 'Гарниры',
      Drinks: 'Напитки',
    },
  },

  UZ: {
    heroEyebrow: 'Uy nonvoyxonasi · har kuni',
    heroTitle: "Baxtning ta'mi har bir bo'lakda",
    heroTitleLead: "Baxtning ta'mi",
    heroTitleAccent: "har bir bo'lakda",
    heroSubtitle:
      "Yangi pishiriqlar, milliy taomlar va sevimli ta'mlar — bitta menyuda.",
    heroButton: "Menyuni ochish",
    heroNote: "Har kuni g'amxo'rlik bilan tayyorlaymiz",
    menuEyebrow: 'Katalog',
    menuTitle: 'Mazali narsa tanlang',
    menuDescription:
      'Xushbo‘y pishiriqlar, milliy taomlar, yangi mevalar va lapsha. Sevimli taomingizni bir tegishda toping.',
    categoriesNote: 'Barcha narxlar so‘mda ko‘rsatilgan',
    searchPlaceholder: 'Menyu bo‘yicha qidirish',
    qrLabel: 'QR menyuni ochish',
    qrTitle: 'Telefoningizdagi menyu',
    qrHint: 'Kamerani kodga qarating — katalog telefoningizda ochiladi.',
    navMenu: 'Menyu',
    navContacts: 'Aloqa',
    priceLabel: 'Narxi',
    priceTba: 'Narx aniqlanmoqda',
    modalNote: 'Har kuni yangidan tayyorlanadi',
    footerVisit: 'Ijtimoiy tarmoqlar',
    footerContact: 'Aloqa',
    footerHours: 'Ish vaqti',
    footerHoursValue: 'Har kuni · 08:00 – 23:00',
    footerEmail: 'shaxzodzikrillayev19@gmail.com',
    footerPhone: '+998 90 806 28 82',
    footerRights: 'Barcha huquqlar himoyalangan',
    countLabel: (count) => `${count} ta mahsulot`,
    emptyTitle: 'Hech narsa topilmadi',
    emptyText: "Boshqa so'rov yoki toifani sinab ko'ring.",
    categories: {
      All: 'Hammasi',
      Pastries: 'Pishiriqlar',
      Desserts: 'Shirinliklar',
      National: 'Somsa va milliy pishiriqlar',
      FastFood: 'Fast food',
      Fruits: 'Mevalar',
      Groceries: 'Mahsulotlar',
      Noodles: 'Lapsha',
      Dishes: 'Taomlar',
      Sides: 'Qo‘shimchalar',
      Drinks: 'Ichimliklar',
    },
  },

  EN: {
    heroEyebrow: 'Home bakery · baked every morning',
    heroTitle: 'A little taste of happiness in every bite',
    heroTitleLead: 'A little taste of happiness',
    heroTitleAccent: 'in every bite',
    heroSubtitle:
      'Fresh pastries, national specialities and favourite flavours — all in one menu.',
    heroButton: 'Explore the menu',
    heroNote: 'Made fresh every day with care',
    menuEyebrow: 'The catalogue',
    menuTitle: 'Pick something delicious',
    menuDescription:
      'Fragrant pastries, national specialities, fresh fruit and noodles. Find your favourite in a single tap.',
    categoriesNote: 'All prices are shown in sums',
    searchPlaceholder: 'Search the menu',
    qrLabel: 'Open QR menu',
    qrTitle: 'Menu on your phone',
    qrHint: 'Point your camera at the code to open the catalogue on your phone.',
    navMenu: 'Menu',
    navContacts: 'Contact',
    priceLabel: 'Price',
    priceTba: 'Price to be confirmed',
    modalNote: 'Prepared fresh every day',
    footerVisit: 'Find us',
    footerContact: 'Contact',
    footerHours: 'Opening hours',
    footerHoursValue: 'Every day · 08:00 – 23:00',
    footerEmail: 'shaxzodzikrillayev19@gmail.com',
    footerPhone: '+998 90 806 28 82',
    footerRights: 'All rights reserved',
    countLabel: (count) => `${count} items`,
    emptyTitle: 'Nothing found',
    emptyText: 'Try another search or choose a different category.',
    categories: {
      All: 'All',
      Pastries: 'Pastries',
      Desserts: 'Desserts',
      National: 'Samsa & local bakes',
      FastFood: 'Fast food',
      Fruits: 'Fruits',
      Groceries: 'Groceries',
      Noodles: 'Noodles',
      Dishes: 'Dishes',
      Sides: 'Sides',
      Drinks: 'Drinks',
    },
  },
};