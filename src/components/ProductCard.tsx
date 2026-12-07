import { Product } from '@/data/products';
import { SITE } from '@/config/site';

interface ProductCardProps {
  product: Product;
  showButton?: boolean;
}

export default function ProductCard({ product, showButton = true }: ProductCardProps) {
  const isAvailable = product.status === 'available';

  if (!isAvailable) {
    return (
      <div
        className="flex flex-col"
        data-testid={`card-product-${product.id}`}
        aria-label={`${product.name} — coming soon`}
      >
        <div
          className="product-image-wrap mb-4"
          style={{ opacity: 0.5 }}
        >
          <img
            src={product.primaryImage}
            alt={product.primaryAlt}
            style={{ filter: 'grayscale(100%)' }}
          />
          {/* Coming Soon badge */}
          <span
            className="absolute top-3 left-3 label-eyebrow px-2.5 py-1 rounded-full text-xs"
            style={{
              backgroundColor: 'var(--sage)',
              color: 'var(--paper)',
              fontSize: '0.625rem',
              letterSpacing: '0.1em',
            }}
            data-testid={`badge-coming-soon-${product.id}`}
          >
            Coming Soon
          </span>
        </div>
        <div>
          <h3
            className="font-display text-lg mb-1"
            style={{
              color: 'var(--charcoal-text)',
              fontFamily: "'Fraunces', Georgia, serif",
              opacity: 0.5,
            }}
          >
            {product.name}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(42,38,34,0.4)' }}>
            {product.blurb}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="product-card flex flex-col group"
      data-testid={`card-product-${product.id}`}
      tabIndex={0}
      role="article"
      aria-label={product.name}
    >
      <div className="product-image-wrap mb-4">
        <img
          src={product.primaryImage}
          alt={product.primaryAlt}
          className="primary"
        />
        {product.secondaryImage && (
          <img
            src={product.secondaryImage}
            alt={product.secondaryAlt || `${product.name} in use`}
            className="secondary"
          />
        )}
        {/* IN STOCK badge */}
        <span
          className="absolute top-3 left-3 label-eyebrow px-2.5 py-1 rounded-full text-xs"
          style={{
            backgroundColor: 'rgba(250,247,241,0.9)',
            color: 'var(--ember)',
            fontSize: '0.625rem',
            letterSpacing: '0.1em',
          }}
          data-testid={`badge-in-stock-${product.id}`}
        >
          In Stock
        </span>
      </div>
      <div className="flex flex-col flex-1">
        <h3
          className="font-display text-xl mb-1.5"
          style={{ color: 'var(--charcoal-text)', fontFamily: "'Fraunces', Georgia, serif" }}
        >
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'rgba(42,38,34,0.65)' }}>
          {product.blurb}
        </p>
        {showButton && (
          <a
            href={SITE.takealotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: 'var(--ember)',
              color: 'var(--paper)',
              fontFamily: "'Inter', sans-serif",
            }}
            data-testid={`link-buy-${product.id}`}
          >
            Buy on Takealot
          </a>
        )}
      </div>
    </div>
  );
}
