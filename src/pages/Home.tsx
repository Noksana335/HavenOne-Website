import { Link } from 'wouter';
import { PRODUCTS, getProduct } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import TileWall from '@/components/TileWall';
import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';
import { COPY } from '@/config/season';

const display = "'Fraunces', Georgia, serif";
const sans = "'Inter', sans-serif";

export default function Home() {
  const guide = COPY.giftGuide;

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        className="relative min-h-[100dvh] flex items-center overflow-hidden"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Hero"
        data-testid="section-hero"
      >
        {/* Seasonal glow — warm ember in winter, low summer sun in summer */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{ background: 'var(--hero-glow)' }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="label-eyebrow mb-6" style={{ color: 'var(--accent-on-ink)' }}>
              {COPY.hero.eyebrow}
            </p>
            <h1
              className="font-display mb-6 leading-[1.1]"
              style={{
                fontFamily: display,
                color: 'var(--parchment)',
                fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
                fontWeight: 400,
              }}
            >
              {COPY.hero.titleStart}
              <em style={{ color: 'var(--accent-on-ink)', fontStyle: 'italic' }}>
                {COPY.hero.titleEmphasis}
              </em>
            </h1>
            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: 'rgba(var(--parchment-rgb),0.78)' }}
            >
              {COPY.hero.body}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={SITE.takealotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ backgroundColor: 'var(--ember)', color: 'var(--paper)', fontFamily: sans }}
                data-testid="link-hero-shop-takealot"
              >
                {COPY.hero.primaryCta}
              </a>
              {guide ? (
                <a
                  href="#gift-guide"
                  className="inline-flex items-center px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200"
                  style={{
                    border: '1px solid rgba(var(--parchment-rgb),0.3)',
                    color: 'var(--parchment)',
                    fontFamily: sans,
                  }}
                  data-testid="link-hero-gift-guide"
                >
                  {COPY.hero.secondaryCta}
                </a>
              ) : (
                <Link
                  href="/products"
                  className="inline-flex items-center px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200"
                  style={{
                    border: '1px solid rgba(var(--parchment-rgb),0.25)',
                    color: 'var(--parchment)',
                    fontFamily: sans,
                  }}
                  data-testid="link-hero-view-products"
                >
                  {COPY.hero.secondaryCta}
                </Link>
              )}
            </div>
          </div>

          {/* Hero decoration — three staggered product images */}
          <div className="hidden lg:grid grid-cols-3 gap-4 items-end" aria-hidden="true">
            {PRODUCTS.map((product, i) => (
              <div
                key={product.id}
                className="rounded-2xl overflow-hidden"
                style={{
                  aspectRatio: '3/4',
                  transform: `translateY(${i === 1 ? '-24px' : i === 2 ? '-8px' : '0'})`,
                  boxShadow: '0 20px 40px -16px rgba(0,0,0,0.35)',
                }}
              >
                <img src={product.primaryImage} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
          <div
            className="w-0.5 h-12"
            style={{ background: 'linear-gradient(to bottom, rgba(var(--parchment-rgb),0.4), transparent)' }}
          />
        </div>
      </section>

      {/* ── Featured products ─────────────────────────────── */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="Featured products"
        data-testid="section-featured-products"
      >
        <div className="max-w-6xl mx-auto px-6">
          <SectionFade>
            <div className="mb-14">
              <p className="label-eyebrow mb-3" style={{ color: 'var(--ember)' }}>
                {COPY.featured.eyebrow}
              </p>
              <h2
                className="font-display"
                style={{
                  fontFamily: display,
                  color: 'var(--charcoal-text)',
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  fontWeight: 400,
                }}
              >
                {COPY.featured.title}
              </h2>
            </div>
          </SectionFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product, i) => (
              <SectionFade key={product.id} delay={i * 100}>
                <ProductCard product={product} />
              </SectionFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gift guide (seasonal) ─────────────────────────── */}
      {guide && (
        <section
          id="gift-guide"
          className="py-24 scroll-mt-16"
          style={{ backgroundColor: 'var(--paper)' }}
          aria-label="Gift guide"
          data-testid="section-gift-guide"
        >
          <div className="max-w-6xl mx-auto px-6">
            <SectionFade>
              <div className="mb-14 max-w-2xl">
                <p className="label-eyebrow mb-3" style={{ color: 'var(--ember)' }}>
                  {guide.eyebrow}
                </p>
                <h2
                  className="font-display mb-4"
                  style={{
                    fontFamily: display,
                    color: 'var(--charcoal-text)',
                    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                    fontWeight: 400,
                  }}
                >
                  {guide.title}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}>
                  {guide.intro}
                </p>
              </div>
            </SectionFade>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {guide.picks.map((pick, i) => {
                const product = getProduct(pick.productId);
                if (!product) return null;
                return (
                  <SectionFade key={pick.productId} delay={i * 100}>
                    <article
                      className="h-full flex flex-col rounded-2xl overflow-hidden"
                      style={{
                        backgroundColor: 'var(--parchment)',
                        border: '1px solid rgba(var(--charcoal-rgb),0.08)',
                      }}
                      data-testid={`gift-pick-${pick.productId}`}
                    >
                      <div className="relative" style={{ aspectRatio: '4/3' }}>
                        <img
                          src={product.secondaryImage ?? product.primaryImage}
                          alt={product.secondaryAlt ?? product.primaryAlt}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <span
                          className="absolute top-3 left-3 label-eyebrow px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: 'var(--sun)',
                            color: 'var(--charcoal-text)',
                            fontSize: '0.625rem',
                            letterSpacing: '0.1em',
                          }}
                        >
                          {pick.forWho}
                        </span>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h3
                          className="font-display text-xl mb-2"
                          style={{ fontFamily: display, color: 'var(--charcoal-text)' }}
                        >
                          {product.name}
                        </h3>
                        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}>
                          {pick.why}
                        </p>
                        <a
                          href={SITE.takealotUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm font-medium transition-opacity hover:opacity-70"
                          style={{ color: 'var(--ember)', fontFamily: sans }}
                          data-testid={`link-gift-${pick.productId}`}
                        >
                          Gift it on Takealot
                          <svg className="ml-1.5 w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </a>
                      </div>
                    </article>
                  </SectionFade>
                );
              })}
            </div>

            <SectionFade>
              <p className="text-sm mt-10 text-center" style={{ color: 'rgba(var(--charcoal-rgb),0.6)' }}>
                {guide.footnote}
              </p>
            </SectionFade>
          </div>
        </section>
      )}

      {/* ── Brand Promise ────────────────────────────────── */}
      <section
        className="py-24"
        style={{ backgroundColor: guide ? 'var(--parchment)' : 'var(--paper)' }}
        aria-label="Brand promise"
        data-testid="section-brand-promise"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionFade>
            <p className="label-eyebrow mb-6" style={{ color: 'var(--ember)' }}>
              {COPY.promise.eyebrow}
            </p>
            <h2
              className="font-display mb-8 leading-[1.2]"
              style={{
                fontFamily: display,
                color: 'var(--charcoal-text)',
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: 400,
              }}
            >
              {COPY.promise.titleStart}
              <em style={{ color: 'var(--ember)', fontStyle: 'italic' }}>{COPY.promise.titleEmphasis}</em>
            </h2>
            {COPY.promise.paragraphs.map((text, i) => (
              <p
                key={i}
                className={`text-base leading-loose max-w-2xl mx-auto ${i < COPY.promise.paragraphs.length - 1 ? 'mb-6' : ''}`}
                style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}
              >
                {text}
              </p>
            ))}
          </SectionFade>
        </div>
      </section>

      {/* ── Tile wall + Instagram invite ─────────────────── */}
      <TileWall />

      {/* ── Takealot CTA ────────────────────────────────── */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Shop on Takealot"
        data-testid="section-takealot-cta"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionFade>
            <p className="label-eyebrow mb-5" style={{ color: 'var(--accent-on-ink)' }}>
              {COPY.cta.eyebrow}
            </p>
            <h2
              className="font-display mb-6"
              style={{
                fontFamily: display,
                color: 'var(--parchment)',
                fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                fontWeight: 400,
              }}
            >
              {COPY.cta.title}
            </h2>
            <p className="text-sm mb-8" style={{ color: 'rgba(var(--parchment-rgb),0.7)' }}>
              {COPY.cta.body}
            </p>
            <a
              href={SITE.takealotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ backgroundColor: 'var(--ember)', color: 'var(--paper)', fontFamily: sans }}
              data-testid="link-cta-takealot"
            >
              {COPY.cta.button}
            </a>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
