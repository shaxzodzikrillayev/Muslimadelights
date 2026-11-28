import cakeImage from '../assets/images/dessert-cake.jpg';
import macaronsImage from '../assets/images/dessert-macarons.jpg';
import selectionImage from '../assets/images/dessert-selection.jpg';

export const BRAND = {
  name: 'Muslima Delights',
  nameUpper: 'MUSLIMA DELIGHTS',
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
    src: macaronsImage,
    alt: 'Delicately crafted macarons',
    label: 'French macarons',
  },
  {
    src: selectionImage,
    alt: 'An elegant selection of desserts',
    label: 'Dessert selection',
  },
  {
    src: cakeImage,
    alt: 'A richly finished celebration cake',
    label: 'Celebration cake',
  },
];

/** Assets that must be ready before the intro hands over to the site. */
export const CRITICAL_ASSETS: string[] = DESSERT_IMAGES.map((image) => image.src);
