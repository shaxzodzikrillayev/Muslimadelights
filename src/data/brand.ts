const productImages = import.meta.glob<string>('../assets/images/products/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const image = (file: string): string =>
  productImages[`../assets/images/products/${file}.jpg`] ??
  productImages[`../assets/images/products/${file}.png`] ??
  '';

export const BRAND = {
  name: 'Home Bakery',
  nameUpper: 'HOME BAKERY',
  tagline: 'Вкус счастья в каждом кусочке.',
  introTagline: 'Вкус счастья в каждом кусочке',
  descriptor: 'Пекарня · меню по QR-коду',
} as const;

export interface DessertImage {
  src: string;
  alt: string;
  label: string;
}

export const DESSERT_IMAGES: readonly DessertImage[] = [
  {
    src: image('croissant'),
    alt: 'Свежеиспечённый круасан',
    label: 'Свежая выпечка',
  },
  {
    src: image('eclair'),
    alt: 'Эклер с нежным кремом',
    label: 'Десерты',
  },
  {
    src: image('samsa-meat'),
    alt: 'Сомса с мясной начинкой',
    label: 'Национальная выпечка',
  },
];

/** Assets that must be ready before the intro hands over to the site. */
export const CRITICAL_ASSETS: string[] = DESSERT_IMAGES.map((dessert) => dessert.src);

export const CONTACT_PHONE = '+998 90 806 28 82';
