import imageA from '../assets/images/image.png';
import imageB from '../assets/images/image copy.png';
import imageC from '../assets/images/image copy 2.png';

export const BRAND = {
  name: 'Home Bakery',
  nameUpper: 'HOME BAKERY',
  tagline: 'A little taste of happiness.',
  introTagline: 'A little taste of happiness',
  descriptor: 'Dessert bar · QR menu',
} as const;

export interface DessertImage {
  src: string;
  alt: string;
  label: string;
}

export const DESSERT_IMAGES: readonly DessertImage[] = [
  {
    src: imageB,
    alt: 'Signature dessert presentation',
    label: 'Signature dessert',
  },
  {
    src: imageC,
    alt: 'Elegant dessert selection',
    label: 'Dessert selection',
  },
  {
    src: imageA,
    alt: 'Featured dessert creation',
    label: 'Featured dessert',
  },
];

/** Assets that must be ready before the intro hands over to the site. */
export const CRITICAL_ASSETS: string[] = DESSERT_IMAGES.map((image) => image.src);
