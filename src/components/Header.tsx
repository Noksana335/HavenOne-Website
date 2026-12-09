import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      style={{ backgroundColor: 'var(--ink)' }}
      className="sticky top-0 z-50"
      data-testid="site-header"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-display text-xl font-medium tracking-wide"
          style={{ color: 'var(--parchment)', fontFamily: "'Fraunces', Georgia, serif" }}
          data-testid="link-home-wordmark"
        >
          Haven One
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = location === href;
            return (
              <Link
                key={href}
                href={href}
                className="label-eyebrow transition-colors duration-200"
                style={{
                  color: isActive ? 'var(--accent-on-ink)' : 'var(--parchment)',
                  opacity: isActive ? 1 : 0.75,
                }}
                data-testid={`nav-link-${label.toLowerCase()}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          data-testid="button-mobile-menu"
          style={{ color: 'var(--parchment)' }}
        >
          <span
            className="block w-6 h-0.5 transition-all duration-200"
            style={{
              backgroundColor: 'var(--parchment)',
              transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none',
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-200"
            style={{
              backgroundColor: 'var(--parchment)',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-6 h-0.5 transition-all duration-200"
            style={{
              backgroundColor: 'var(--parchment)',
              transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          className="md:hidden"
          style={{ backgroundColor: 'var(--ink)', borderTop: '1px solid rgba(var(--parchment-rgb),0.12)' }}
          aria-label="Mobile navigation"
          data-testid="mobile-nav"
        >
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-6">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = location === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className="label-eyebrow text-sm"
                  style={{
                    color: isActive ? 'var(--accent-on-ink)' : 'var(--parchment)',
                    opacity: isActive ? 1 : 0.8,
                  }}
                  data-testid={`mobile-nav-link-${label.toLowerCase()}`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
