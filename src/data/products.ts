import hotWaterBottlePrimary from '@/assets/products/hot-water-bottle-primary.jpg';
import hotWaterBottleSecondary from '@/assets/products/hot-water-bottle-secondary.jpg';
import flaskPrimary from '@/assets/products/flask-primary.jpg';
import flaskSecondary from '@/assets/products/flask-secondary.jpg';
import rechargeableLightPrimary from '@/assets/products/rechargeable-light-primary.jpg';
import rechargeableLightSecondary from '@/assets/products/rechargeable-light-secondary.jpg';
import blenderPrimary from '@/assets/products/blender-primary.jpg';
import electricBlanketPrimary from '@/assets/products/electric-blanket-primary.jpg';

export type ProductStatus = 'available' | 'coming-soon';

export interface Product {
  id: string;
  name: string;
  blurb: string;
  status: ProductStatus;
  primaryImage: string;
  secondaryImage?: string;
  primaryAlt: string;
  secondaryAlt?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'hot-water-bottle',
    name: 'Hot Water Bottle',
    blurb: 'Classic warmth for cold nights.',
    status: 'available',
    primaryImage: hotWaterBottlePrimary,
    secondaryImage: hotWaterBottleSecondary,
    primaryAlt: 'Haven One hot water bottle, front-facing product shot on warm cream background',
    secondaryAlt: 'Hands cradling a Haven One hot water bottle in a cozy home setting',
  },
  {
    id: 'flask',
    name: 'Flask',
    blurb: 'Keeps drinks hot or cold, hours on end.',
    status: 'available',
    primaryImage: flaskPrimary,
    secondaryImage: flaskSecondary,
    primaryAlt: 'Haven One stainless steel insulated flask, clean product shot on warm cream background',
    secondaryAlt: 'Haven One flask being poured into a ceramic mug, warm steam rising',
  },
  {
    id: 'rechargeable-light',
    name: 'Rechargeable Light',
    blurb: 'Cordless glow, wherever you need it.',
    status: 'available',
    primaryImage: rechargeableLightPrimary,
    secondaryImage: rechargeableLightSecondary,
    primaryAlt: 'Haven One rechargeable LED lantern, product shot on warm cream background',
    secondaryAlt: 'Haven One rechargeable light glowing softly on a bedside table at night',
  },
  {
    id: 'blender',
    name: 'Blender',
    blurb: 'Powerful blending, coming soon.',
    status: 'coming-soon',
    primaryImage: blenderPrimary,
    primaryAlt: 'Haven One blender, coming soon',
  },
  {
    id: 'electric-blanket',
    name: 'Electric Blanket',
    blurb: 'Whole-body warmth, coming soon.',
    status: 'coming-soon',
    primaryImage: electricBlanketPrimary,
    primaryAlt: 'Haven One electric blanket, coming soon',
  },
];

export const AVAILABLE_PRODUCTS = PRODUCTS.filter(p => p.status === 'available');
export const COMING_SOON_PRODUCTS = PRODUCTS.filter(p => p.status === 'coming-soon');
