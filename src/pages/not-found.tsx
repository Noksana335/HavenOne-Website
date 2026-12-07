import { Link } from 'wouter';

export default function NotFound() {
  return (
    <main
      className="min-h-[100dvh] flex items-center justify-center"
      style={{ backgroundColor: 'var(--parchment)' }}
      data-testid="page-not-found"
    >
      <div className="max-w-lg mx-auto px-6 text-center py-24">
        <p
          className="font-display mb-4"
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            color: 'var(--ember)',
            fontSize: '5rem',
            fontWeight: 300,
            lineHeight: 1,
            opacity: 0.4,
          }}
          aria-hidden="true"
        >
          404
        </p>
        <h1
          className="font-display mb-5"
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            color: 'var(--charcoal-text)',
            fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
            fontWeight: 400,
          }}
        >
          This room doesn't exist.
        </h1>
        <p
          className="text-base leading-relaxed mb-8"
          style={{ color: 'rgba(42,38,34,0.6)' }}
        >
          The page you're looking for has moved, or may never have existed. Let's get you back somewhere warm.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90"
          style={{
            backgroundColor: 'var(--ember)',
            color: 'var(--paper)',
            fontFamily: "'Inter', sans-serif",
          }}
          data-testid="link-not-found-home"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
