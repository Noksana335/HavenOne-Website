import { PRODUCTS } from '@/data/products';
import { SITE } from '@/config/site';
import { COPY } from '@/config/season';

/**
 * Instagram invite framed by a border of photo tiles (Lumia-style mosaic).
 *
 * PHOTOS: put your Instagram pictures in  src/assets/instagram/
 * (.jpg, .jpeg, .png or .webp — any names; they are used in filename order).
 * Until that folder has pictures, the frame uses the product photos.
 * 22 pictures fill the desktop frame without repeats; fewer simply repeat.
 */

const instagramPhotos = Object.entries(
  import.meta.glob('@/assets/instagram/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>,
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);

const fallbackPhotos = PRODUCTS.flatMap((p) => [p.primaryImage, p.secondaryImage].filter(Boolean) as string[]);
const PHOTOS = instagramPhotos.length > 0 ? instagramPhotos : fallbackPhotos;
const photo = (i: number) => PHOTOS[i % PHOTOS.length];

/*
  Desktop frame: 12 columns × 4 rows. Letters = photo tiles, * = the invite.

      L1 L1 L2 T1 T2 T2 T3 T4 T4 R1 R2 R2
      L1 L1 L3 *  *  *  *  *  *  R3 R2 R2
      L4 L5 L3 *  *  *  *  *  *  R3 R4 R5
      L6 L6 L7 B1 B1 B2 B3 B3 B4 R6 R7 R7

  On phones (4 columns) the first 8 photos sit above the invite and the next 8 below.
*/
const FRAME: string[] = [
  // left band
  'lg:col-start-1 lg:row-start-1 lg:col-span-2 lg:row-span-2', // L1
  'lg:col-start-3 lg:row-start-1', // L2
  'lg:col-start-3 lg:row-start-2 lg:row-span-2', // L3
  'lg:col-start-1 lg:row-start-3', // L4
  // top band
  'lg:col-start-4 lg:row-start-1', // T1
  'lg:col-start-5 lg:row-start-1 lg:col-span-2', // T2
  'lg:col-start-7 lg:row-start-1', // T3
  'lg:col-start-8 lg:row-start-1 lg:col-span-2', // T4
  // ── on phones the invite goes here ──
  // right band
  'lg:col-start-10 lg:row-start-1', // R1
  'lg:col-start-11 lg:row-start-1 lg:col-span-2 lg:row-span-2', // R2
  'lg:col-start-10 lg:row-start-2 lg:row-span-2', // R3
  'lg:col-start-11 lg:row-start-3', // R4
  'lg:col-start-12 lg:row-start-3', // R5
  // bottom band
  'lg:col-start-4 lg:row-start-4 lg:col-span-2', // B1
  'lg:col-start-6 lg:row-start-4', // B2
  'lg:col-start-7 lg:row-start-4 lg:col-span-2', // B3
  // desktop only from here (phones show 16 photos)
  'hidden lg:block lg:col-start-9 lg:row-start-4', // B4
  'hidden lg:block lg:col-start-10 lg:row-start-4', // R6
  'hidden lg:block lg:col-start-11 lg:row-start-4 lg:col-span-2', // R7
  'hidden lg:block lg:col-start-2 lg:row-start-3', // L5
  'hidden lg:block lg:col-start-1 lg:row-start-4 lg:col-span-2', // L6
  'hidden lg:block lg:col-start-3 lg:row-start-4', // L7
];

function PhotoTile({ src, className }: { src: string; className: string }) {
  return (
    <div className={`tile-photo relative overflow-hidden ${className}`} aria-hidden="true">
      <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
    </div>
  );
}

function Invite() {
  const { invite } = COPY.tileWall;
  return (
    <div
      className="tile-invite lg:col-start-4 lg:row-start-2 lg:col-span-6 lg:row-span-2 flex flex-col items-center justify-center text-center px-6 py-10 lg:py-0"
      data-testid="tile-instagram-invite"
    >
      <p
        className="uppercase mb-2"
        style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.66rem', letterSpacing: '0.28em', fontWeight: 600, color: 'var(--ember)' }}
      >
        {invite.eyebrow}
      </p>
      <h3
        className="mb-2 leading-[1.05]"
        style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 'clamp(1.7rem, 2.5vw, 2.4rem)', fontWeight: 400, color: '#111111' }}
      >
        {invite.title}
      </h3>
      <p
        className="text-sm leading-snug mb-5 max-w-md"
        style={{ color: 'rgba(17,17,17,0.72)', fontFamily: "'Inter', sans-serif" }}
      >
        {invite.body}
      </p>
      <a
        href={SITE.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-7 py-3 text-sm font-medium tracking-wide transition-opacity hover:opacity-85 active:scale-95"
        style={{ backgroundColor: '#000000', color: '#FFFFFF', fontFamily: "'Inter', sans-serif" }}
        data-testid="link-instagram-invite"
      >
        {invite.cta}
      </a>
      <span className="mt-2.5 text-xs" style={{ color: 'rgba(17,17,17,0.6)', fontFamily: "'Inter', sans-serif" }}>
        {SITE.instagramHandle}
      </span>
    </div>
  );
}

export default function TileWall() {
  return (
    <section
      className="w-full"
      style={{ backgroundColor: '#000000' }}
      aria-label="Haven One on Instagram"
      data-testid="section-tile-wall"
    >
      {/* Phones: photos / invite / photos stacked. Desktop: one 12-column grid (the inner wrappers dissolve). */}
      <div className="tile-wall flex flex-col gap-[2px] lg:grid lg:grid-cols-12">
        <div className="tile-rows grid grid-cols-4 gap-[2px] lg:contents">
          {FRAME.slice(0, 8).map((cls, i) => (
            <PhotoTile key={i} src={photo(i)} className={cls} />
          ))}
        </div>
        <Invite />
        <div className="tile-rows grid grid-cols-4 gap-[2px] lg:contents">
          {FRAME.slice(8).map((cls, i) => (
            <PhotoTile key={i + 8} src={photo(i + 8)} className={cls} />
          ))}
        </div>
      </div>
    </section>
  );
}
