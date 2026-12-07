import { Link } from 'wouter';
import { AVAILABLE_PRODUCTS, COMING_SOON_PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

export default function Home() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section
        className="relative min-h-[100dvh] flex items-center"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Hero"
        data-testid="section-hero"
      >
        {/* Subtle warm radial gradient — the "ember glow" */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 60% 55%, rgba(201,124,75,0.13) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="label-eyebrow mb-6"
              style={{ color: 'var(--ember)', opacity: 0.9 }}
            >
              South African Home Comfort
            </p>
            <h1
              className="font-display mb-6 leading-[1.1]"
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                color: 'var(--parchment)',
                fontSize: 'clamp(2.6rem, 6vw, 4.5rem)',
                fontWeight: 400,
              }}
            >
              The glow of a haven,{' '}
              <em style={{ color: 'var(--ember)', fontStyle: 'italic' }}>
                every evening.
              </em>
            </h1>
            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: 'rgba(239,230,216,0.7)' }}
            >
              Haven One makes the small, warm things that make a house feel like home. Hot water bottles, flasks, rechargeable lights — built for the hours after dark.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={SITE.takealotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  backgroundColor: 'var(--ember)',
                  color: 'var(--paper)',
                  fontFamily: "'Inter', sans-serif",
                }}
                data-testid="link-hero-shop-takealot"
              >
                Shop on Takealot
              </a>
              <Link
                href="/products"
                className="inline-flex items-center px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200"
                style={{
                  border: '1px solid rgba(239,230,216,0.25)',
                  color: 'var(--parchment)',
                  fontFamily: "'Inter', sans-serif",
                }}
                data-testid="link-hero-view-products"
              >
                View Products
              </Link>
            </div>
          </div>

          {/* Hero decoration — three staggered product images */}
          <div className="hidden lg:grid grid-cols-3 gap-4 items-end" aria-hidden="true">
            {AVAILABLE_PRODUCTS.map((product, i) => (
              <div
                key={product.id}
                className="rounded-2xl overflow-hidden"
                style={{
                  aspectRatio: '3/4',
                  transform: `translateY(${i === 1 ? '-24px' : i === 2 ? '-8px' : '0'})`,
                  opacity: 0.9,
                }}
              >
                <img
                  src={product.primaryImage}
                  alt={product.primaryAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
          <div
            className="w-0.5 h-12"
            style={{
              background: 'linear-gradient(to bottom, rgba(239,230,216,0.4), transparent)',
            }}
          />
        </div>
      </section>

      {/* ── In Your Haven Tonight ─────────────────────────── */}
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
                In Your Haven Tonight
              </p>
              <h2
                className="font-display"
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  color: 'var(--charcoal-text)',
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  fontWeight: 400,
                }}
              >
                Ready to bring home.
              </h2>
            </div>
          </SectionFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {AVAILABLE_PRODUCTS.map((product, i) => (
              <SectionFade key={product.id} delay={i * 100}>
                <ProductCard product={product} />
              </SectionFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand Promise ────────────────────────────────── */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--paper)' }}
        aria-label="Brand promise"
        data-testid="section-brand-promise"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionFade>
            <p className="label-eyebrow mb-6" style={{ color: 'var(--ember)' }}>
              What We Stand For
            </p>
            <h2
              className="font-display mb-8 leading-[1.2]"
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                color: 'var(--charcoal-text)',
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight: 400,
              }}
            >
              Not extraordinary. Just quietly, reliably{' '}
              <em style={{ color: 'var(--ember)', fontStyle: 'italic' }}>good.</em>
            </h2>
            <p
              className="text-base leading-loose max-w-2xl mx-auto mb-6"
              style={{ color: 'rgba(42,38,34,0.7)' }}
            >
              We don't chase trend. We think about the moment you reach for a hot water bottle on a cold Tuesday night. The flask you pack for an early morning. The light you switch on when load-shedding hits. Those moments deserve products that simply work — and feel considered enough to belong in a home you care about.
            </p>
            <p
              className="text-base leading-loose max-w-2xl mx-auto"
              style={{ color: 'rgba(42,38,34,0.7)' }}
            >
              Haven One is a small South African brand. Our products are sold through Takealot — which means delivery, returns, and trust you already have.
            </p>
          </SectionFade>
        </div>
      </section>

      {/* ── Coming Soon Teaser ───────────────────────────── */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="Coming soon products"
        data-testid="section-coming-soon"
      >
        <div className="max-w-6xl mx-auto px-6">
          <SectionFade>
            <div className="mb-14">
              <p className="label-eyebrow mb-3" style={{ color: 'var(--sage)' }}>
                More on the Way
              </p>
              <h2
                className="font-display"
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  color: 'var(--charcoal-text)',
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  fontWeight: 400,
                }}
              >
                Expanding the haven.
              </h2>
            </div>
          </SectionFade>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl">
            {COMING_SOON_PRODUCTS.map((product, i) => (
              <SectionFade key={product.id} delay={i * 100}>
                <ProductCard product={product} showButton={false} />
              </SectionFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── Takealot CTA ────────────────────────────────── */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Shop on Takealot"
        data-testid="section-takealot-cta"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionFade>
            <p className="label-eyebrow mb-5" style={{ color: 'var(--ember)', opacity: 0.8 }}>
              Where to Buy
            </p>
            <h2
              className="font-display mb-6"
              style={{
                fontFamily: "'Fraunces', Georgia, serif",
                color: 'var(--parchment)',
                fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                fontWeight: 400,
              }}
            >
              All Haven One products are available on Takealot.
            </h2>
            <p className="text-sm mb-8" style={{ color: 'rgba(239,230,216,0.55)' }}>
              Fast delivery across South Africa. Easy returns. A storefront you can trust.
            </p>
            <a
              href={SITE.takealotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: 'var(--ember)',
                color: 'var(--paper)',
                fontFamily: "'Inter', sans-serif",
              }}
              data-testid="link-cta-takealot"
            >
              Visit Our Takealot Storefront
            </a>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
