import type { Category } from './menu';

export const LANGUAGES = ['RU', 'UZ', 'EN'] as const;
export type Language = (typeof LANGUAGES)[number];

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
  EN: {
    heroEyebrow: 'Welcome to Home Bakery',
    heroTitle: 'A little taste of happiness',
    heroTitleLead: 'A little taste of',
    heroTitleAccent: 'happiness',
    heroSubtitle: 'Discover something delicious',
    heroButton: 'Explore Menu',
    heroNote: 'Made to be savoured slowly',
    menuEyebrow: 'The collection',
    menuTitle: 'Our Menu',
    menuDescription:
      'A thoughtfully curated selection of cakes, desserts and coffee — each one made to bring a little happiness to your day.',
    categoriesNote: 'Curated with care',
    searchPlaceholder: 'Search delicacies',
    qrLabel: 'Open QR menu',
    qrTitle: 'Scan the menu',
    qrHint: 'Point your camera at the code to open this menu on your phone.',
    footerVisit: 'Find us',
    footerContact: 'Contact',
    footerHours: 'Opening hours',
    footerHoursValue: 'Every day · 08:00 – 23:00',
    footerEmail: 'shaxzodzikrillayev19@gmail.com',
    footerPhone: '+998 90 806 28 82',
    footerRights: 'All rights reserved',
    countLabel: (count) => `${count} delicacies`,
    emptyTitle: 'Nothing sweet found',
    emptyText: 'Try another search or explore a different category.',
    categories: {
      All: 'All',
      Cakes: 'Cakes',
      Desserts: 'Desserts',
      Pastries: 'Pastries',
      Drinks: 'Drinks',
      Coffee: 'Coffee',
      'Special Offers': 'Special Offers',
    },
  },
  RU: {
    heroEyebrow: 'Добро пожаловать в Home Bakery',
    heroTitle: 'Немного вкуса счастья',
    heroTitleLead: 'Немного вкуса',
    heroTitleAccent: 'счастья',
    heroSubtitle: 'Откройте что-то вкусное',
    heroButton: 'Смотреть меню',
    heroNote: 'Создано, чтобы наслаждаться медленно',
    menuEyebrow: 'Коллекция',
    menuTitle: 'Наше меню',
    menuDescription:
      'Тщательно отобранная коллекция тортов, десертов и кофе — каждое блюдо дарит немного счастья.',
    categoriesNote: 'Подобрано с любовью',
    searchPlaceholder: 'Поиск десертов',
    qrLabel: 'Открыть QR-меню',
    qrTitle: 'Сканируйте меню',
    qrHint: 'Наведите камеру на код, чтобы открыть меню на телефоне.',
    footerVisit: 'Мы в сети',
    footerContact: 'Контакты',
    footerHours: 'Часы работы',
    footerHoursValue: 'Ежедневно · 08:00 – 23:00',
    footerEmail: 'shaxzodzikrillayev19@gmail.com',
    footerPhone: '+998 90 806 28 82',
    footerRights: 'Все права защищены',
    countLabel: (count) => `${count} десертов`,
    emptyTitle: 'Ничего не найдено',
    emptyText: 'Попробуйте другой запрос или выберите категорию.',
    categories: {
      All: 'Все',
      Cakes: 'Торты',
      Desserts: 'Десерты',
      Pastries: 'Выпечка',
      Drinks: 'Напитки',
      Coffee: 'Кофе',
      'Special Offers': 'Спецпредложения',
    },
  },
  UZ: {
    heroEyebrow: 'Home Bakery ga xush kelibsiz',
    heroTitle: "Baxtning kichik bir ta'mi",
    heroTitleLead: 'Baxtning kichik',
    heroTitleAccent: "bir ta'mi",
    heroSubtitle: 'Mazali taomlarni kashf eting',
    heroButton: "Menyuni ko'rish",
    heroNote: "Sekin-asta tatib ko'rish uchun yaratilgan",
    menuEyebrow: 'Kolleksiya',
    menuTitle: 'Bizning menyu',
    menuDescription:
      "Tortlar, shirinliklar va qahvaning tanlangan kolleksiyasi — har biri kuningizga biroz baxt qo'shadi.",
    categoriesNote: 'Ehtiyotkorlik bilan tanlangan',
    searchPlaceholder: 'Shirinlik qidirish',
    qrLabel: "QR menyuni ochish",
    qrTitle: "Menyuni skanerlang",
    qrHint: "Kodga kamerani qarating — menyu telefoningizda ochiladi.",
    footerVisit: 'Ijtimoiy tarmoqlar',
    footerContact: 'Aloqa',
    footerHours: 'Ish vaqti',
    footerHoursValue: 'Har kuni · 08:00 – 23:00',
    footerEmail: 'shaxzodzikrillayev19@gmail.com',
    footerPhone: '+998 90 806 28 82',
    footerRights: 'Barcha huquqlar himoyalangan',
    countLabel: (count) => `${count} ta shirinlik`,
    emptyTitle: 'Hech narsa topilmadi',
    emptyText: "Boshqa so'rov sinab ko'ring yoki boshqa toifani tanlang.",
    categories: {
      All: 'Hammasi',
      Cakes: 'Tortlar',
      Desserts: 'Shirinliklar',
      Pastries: 'Pishiriqlar',
      Drinks: 'Ichimliklar',
      Coffee: 'Qahva',
      'Special Offers': 'Maxsus takliflar',
    },
  },
};
