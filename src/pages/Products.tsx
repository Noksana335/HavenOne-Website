import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import TileWall from '@/components/TileWall';
import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';
import { COPY } from '@/config/season';

export default function Products() {
  return (
    <main data-testid="page-products">
      {/* Page header */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Products page header"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>
            {COPY.productsPage.eyebrow}
          </p>
          <h1
            className="font-display"
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              color: 'var(--parchment)',
              fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
              fontWeight: 400,
            }}
          >
            Haven One Products
          </h1>
        </div>
      </section>

      {/* Available Now */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="Available now products"
        data-testid="section-available"
      >
        <div className="max-w-6xl mx-auto px-6">
          <SectionFade>
            <div className="mb-14">
              <p className="label-eyebrow mb-3" style={{ color: 'var(--ember)' }}>
                {COPY.productsPage.availableEyebrow}
              </p>
              <h2
                className="font-display"
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  color: 'var(--charcoal-text)',
                  fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                  fontWeight: 400,
                }}
              >
                {COPY.productsPage.availableTitle}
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

      {/* Tile wall + Instagram invite */}
      <TileWall />

      {/* Takealot note */}
      <section
        className="py-16"
        style={{ backgroundColor: 'var(--paper)' }}
        aria-label="Shop note"
        data-testid="section-shop-note"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionFade>
            <p className="text-sm mb-6" style={{ color: 'rgba(var(--charcoal-rgb),0.6)' }}>
              {COPY.productsPage.note}
            </p>
            <a
              href={SITE.takealotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: 'var(--ember)',
                color: 'var(--paper)',
                fontFamily: "'Inter', sans-serif",
              }}
              data-testid="link-products-takealot"
            >
              Shop on Takealot
            </a>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
