import { Link } from 'wouter';
import { SITE } from '@/config/site';
import { COPY } from '@/config/season';

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: 'var(--ink)' }}
      className="mt-auto"
      data-testid="site-footer"
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <p
              className="font-display text-2xl font-medium mb-3"
              style={{ color: 'var(--parchment)', fontFamily: "'Fraunces', Georgia, serif" }}
            >
              Haven One
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(var(--parchment-rgb),0.6)' }}>
              {COPY.footerTagline}
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>Pages</p>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/products', label: 'Products' },
                { href: '/faq', label: 'FAQ' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-200 hover:opacity-100"
                    style={{ color: 'rgba(var(--parchment-rgb),0.65)' }}
                    data-testid={`footer-link-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>Legal</p>
            <ul className="space-y-3">
              {[
                { href: '/returns', label: 'Returns & Exchanges' },
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms & Conditions' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-200 hover:opacity-100"
                    style={{ color: 'rgba(var(--parchment-rgb),0.65)' }}
                    data-testid={`footer-link-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>Get in Touch</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm transition-colors duration-200 hover:opacity-100"
                  style={{ color: 'rgba(var(--parchment-rgb),0.65)' }}
                  data-testid="footer-link-email"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneLink}`}
                  className="text-sm transition-colors duration-200 hover:opacity-100"
                  style={{ color: 'rgba(var(--parchment-rgb),0.65)' }}
                  data-testid="footer-link-phone"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="pt-1">
                <div className="flex items-center gap-4">
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(var(--parchment-rgb),0.12)' }} className="pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="text-xs" style={{ color: 'rgba(var(--parchment-rgb),0.4)' }}>
              &copy; {new Date().getFullYear()} Haven One. All rights reserved.
            </p>
            <p className="text-xs" style={{ color: 'rgba(var(--parchment-rgb),0.4)' }}>
              Products sold exclusively through{' '}
              <a
                href={SITE.takealotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-opacity hover:opacity-80"
                style={{ color: 'rgba(var(--parchment-rgb),0.55)' }}
                data-testid="footer-link-takealot"
              >
                our Takealot storefront
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
