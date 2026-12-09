/**
 * Haven One — seasonal look and copy.
 *
 * To change the whole site's season, change ONE word below:
 *   'summer'  → summer / Christmas palette and copy (Dec–Feb)
 *   'winter'  → the original cosy winter palette and copy (May–Aug)
 * Push to GitHub and the site rebuilds with the new look.
 */
export type Season = 'summer' | 'winter';

export const SEASON = 'summer' as Season;

interface GiftPick {
  productId: string;
  forWho: string;
  why: string;
}

interface SeasonCopy {
  /** Thin announcement strip above the menu. Set to null to hide it. */
  banner: { text: string; cta: string } | null;
  hero: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  featured: { eyebrow: string; title: string };
  /** Christmas gift guide on the home page. Set to null to hide it. */
  giftGuide: {
    eyebrow: string;
    title: string;
    intro: string;
    picks: GiftPick[];
    footnote: string;
  } | null;
  promise: { eyebrow: string; titleStart: string; titleEmphasis: string; paragraphs: string[] };
  cta: { eyebrow: string; title: string; body: string; button: string };
  productsPage: { eyebrow: string; availableEyebrow: string; availableTitle: string; note: string };
  /** Short line under each product name, by product id. */
  blurbs: Record<string, string>;
  /** Order products appear in, by product id. */
  productOrder: string[];
  footerTagline: string;
  notFoundLine: string;
  /** Extra FAQ shown at the top of the FAQ page this season. */
  seasonalFaq: { question: string; answer: string } | null;
  /** Instagram invite in the middle of the photo-tile frame. */
  tileWall: {
    invite: { eyebrow: string; title: string; body: string; cta: string };
  };
}

const SUMMER: SeasonCopy = {
  banner: {
    text: "Dezemba is here. Gifts that work as hard as your holiday — order early for Christmas delivery.",
    cta: 'Shop on Takealot',
  },
  hero: {
    eyebrow: 'Summer · Christmas · Dezemba',
    titleStart: 'Made for long, golden ',
    titleEmphasis: 'summer evenings.',
    body:
      "Black Friday's done. Now the braai's lit, the family's on the road and the days are running hot. Haven One makes the small, reliable things that keep December easy: a flask that keeps it cold, a light that keeps the party going, and gifts that actually get used.",
    primaryCta: 'Shop Christmas on Takealot',
    secondaryCta: 'See the Gift Guide',
  },
  featured: {
    eyebrow: 'Ready for December',
    title: 'Pack it. Gift it. Take it to the coast.',
  },
  giftGuide: {
    eyebrow: 'The Haven One Gift Guide',
    title: 'Gifts with a job to do.',
    intro:
      "No more presents that end up in a drawer by January. Pick the person on your list — we've matched the gift.",
    picks: [
      {
        productId: 'flask',
        forWho: 'For the road-tripper',
        why: 'Cold drinks for the long drive to the coast, hot coffee for the 5am start. The one gift that gets used every single day of the holiday.',
      },
      {
        productId: 'rechargeable-light',
        forWho: 'For the braai master',
        why: 'Keeps the party going after sunset — on the stoep, at the campsite, or when the power cuts out halfway through the chops.',
      },
      {
        productId: 'hot-water-bottle',
        forWho: "For the one who's always cold",
        why: "Every family has one — chilly by the aircon in December, freezing by June. They'll thank you twice.",
      },
    ],
    footnote: 'Secret Santa, Friendsmas or the whole family — every pick is sold and delivered through Takealot.',
  },
  promise: {
    eyebrow: 'What We Stand For',
    titleStart: 'Not extraordinary. Just quietly, reliably ',
    titleEmphasis: 'good.',
    paragraphs: [
      "We think about the moments December is made of. The cooler box packed at 4am for the drive down. The braai that runs long past sunset. The gift that's still being used in March. Those moments deserve products that simply work.",
      'Haven One is a small South African brand. Our products are sold through Takealot, so delivery, returns and trust are already sorted — even in the festive rush.',
    ],
  },
  cta: {
    eyebrow: 'Beat the Festive Cut-offs',
    title: 'Get your Christmas sorted on Takealot.',
    body: "Delivery across South Africa and easy returns. Check the delivery date on Takealot when you order so it lands before the 25th.",
    button: 'Shop Haven One on Takealot',
  },
  productsPage: {
    eyebrow: 'Summer & Christmas',
    availableEyebrow: 'In Stock for December',
    availableTitle: 'Ready to ship via Takealot. Order early for Christmas.',
    note:
      "All Haven One products are sold exclusively through our Takealot storefront. Fast delivery, easy returns — all handled by South Africa's most trusted marketplace, right through the festive season.",
  },
  blurbs: {
    flask: 'Keeps drinks cold (or hot) for hours. Road trips, beach days, 5am starts.',
    'rechargeable-light': 'Cordless glow for braais, camping and power cuts.',
    'hot-water-bottle': "For chilly mountain nights and the one who's always cold — a gift that's ready for winter.",
  },
  productOrder: ['flask', 'rechargeable-light', 'hot-water-bottle'],
  footerTagline:
    'South African home-comfort essentials. Made for long summer days and the evenings that follow.',
  notFoundLine:
    "The page you're looking for has moved, or may never have existed. Let's get you back to the good stuff.",
  seasonalFaq: {
    question: 'Will my order arrive before Christmas?',
    answer:
      'Delivery is handled by Takealot, so festive delivery dates depend on your area and the delivery option you choose. Check the delivery estimate on the Takealot product page before you check out, and order early in December to be safe.',
  },
  tileWall: {
    invite: {
      eyebrow: 'By invitation',
      title: "You're on the list.",
      body: 'First looks at new products, restock alerts and the story behind a small South African brand. It all lands on our Instagram first.',
      cta: 'Accept the invite',
    },
  },
};

const WINTER: SeasonCopy = {
  banner: null,
  hero: {
    eyebrow: 'South African Home Comfort',
    titleStart: 'The glow of a haven, ',
    titleEmphasis: 'every evening.',
    body:
      'Haven One makes the small, warm things that make a house feel like home. Hot water bottles, flasks, rechargeable lights built for the hours after dark.',
    primaryCta: 'Shop on Takealot',
    secondaryCta: 'View Products',
  },
  featured: { eyebrow: 'In Your Haven Tonight', title: 'Ready to bring home.' },
  giftGuide: null,
  promise: {
    eyebrow: 'What We Stand For',
    titleStart: 'Not extraordinary. Just quietly, reliably ',
    titleEmphasis: 'good.',
    paragraphs: [
      "We don't chase trend. We think about the moment you reach for a hot water bottle on a cold Tuesday night. The flask you pack for an early morning. The light you switch on when load-shedding hits. Those moments deserve products that simply work and feel considered enough to belong in a home you care about.",
      'Haven One is a small South African brand. Our products are sold through Takealot which means delivery, returns, and trust you already have.',
    ],
  },
  cta: {
    eyebrow: 'Where to Buy',
    title: 'All Haven One products are available on Takealot.',
    body: 'Fast delivery across South Africa. Easy returns. A storefront you can trust.',
    button: 'Visit Our Takealot Storefront',
  },
  productsPage: {
    eyebrow: 'What We Make',
    availableEyebrow: 'Available Now',
    availableTitle: 'In stock and ready to ship via Takealot.',
    note:
      "All Haven One products are sold exclusively through our Takealot storefront. Fast delivery, easy returns, all handled by South Africa's most trusted marketplace.",
  },
  blurbs: {
    'hot-water-bottle': 'Classic warmth for cold nights.',
    flask: 'Keeps drinks hot or cold, hours on end.',
    'rechargeable-light': 'Cordless glow, wherever you need it.',
  },
  productOrder: ['hot-water-bottle', 'flask', 'rechargeable-light'],
  footerTagline:
    'South African home-comfort essentials. Every product built around the glow of an evening at home.',
  notFoundLine:
    "The page you're looking for has moved, or may never have existed. Let's get you back somewhere warm.",
  seasonalFaq: null,
  tileWall: {
    invite: {
      eyebrow: 'By invitation',
      title: 'Pull up a chair.',
      body: 'First looks at new products, restock alerts and the story behind a small South African brand. It all lands on our Instagram first.',
      cta: 'Accept the invite',
    },
  },
};

export const COPY: SeasonCopy = SEASON === 'summer' ? SUMMER : WINTER;
