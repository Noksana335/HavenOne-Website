import hotWaterBottlePrimary from '@/assets/products/hot-water-bottle-primary.jpg';
import hotWaterBottleSecondary from '@/assets/products/hot-water-bottle-secondary.jpg';
import flaskPrimary from '@/assets/products/flask-primary.jpg';
import flaskSecondary from '@/assets/products/flask-secondary.jpg';
import rechargeableLightPrimary from '@/assets/products/rechargeable-light-primary.jpg';
import rechargeableLightSecondary from '@/assets/products/rechargeable-light-secondary.jpg';
import { COPY } from '@/config/season';

export interface Product {
  id: string;
  name: string;
  blurb: string;
  primaryImage: string;
  secondaryImage?: string;
  primaryAlt: string;
  secondaryAlt?: string;
}

const ALL_PRODUCTS: Product[] = [
  {
    id: 'hot-water-bottle',
    name: 'Hot Water Bottle',
    blurb: 'Classic warmth for cold nights.',
    primaryImage: hotWaterBottlePrimary,
    secondaryImage: hotWaterBottleSecondary,
    primaryAlt: 'Haven One hot water bottle, front-facing product shot on warm cream background',
    secondaryAlt: 'Hands cradling a Haven One hot water bottle in a cozy home setting',
  },
  {
    id: 'flask',
    name: 'Flask',
    blurb: 'Keeps drinks hot or cold, hours on end.',
    primaryImage: flaskPrimary,
    secondaryImage: flaskSecondary,
    primaryAlt: 'Haven One stainless steel insulated flask, clean product shot on warm cream background',
    secondaryAlt: 'Haven One flask being poured into a ceramic mug',
  },
  {
    id: 'rechargeable-light',
    name: 'Rechargeable Light',
    blurb: 'Cordless glow, wherever you need it.',
    primaryImage: rechargeableLightPrimary,
    secondaryImage: rechargeableLightSecondary,
    primaryAlt: 'Haven One rechargeable LED lantern, product shot on warm cream background',
    secondaryAlt: 'Haven One rechargeable light glowing softly on a bedside table at night',
  },
];

/** Products in this season's order, with this season's blurb (see src/config/season.ts). */
export const PRODUCTS: Product[] = [...ALL_PRODUCTS]
  .sort((a, b) => {
    const order = COPY.productOrder;
    const ia = order.indexOf(a.id);
    const ib = order.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  })
  .map((p) => ({ ...p, blurb: COPY.blurbs[p.id] ?? p.blurb }));

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
