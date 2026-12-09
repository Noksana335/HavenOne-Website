import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

export default function Contact() {
  return (
    <main data-testid="page-contact">
      {/* Header */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Contact page header"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>
            Reach Out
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
            Get in touch with Haven One.
          </h1>
        </div>
      </section>

      {/* Contact details */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="Contact details"
        data-testid="section-contact-details"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <SectionFade>
            <div>
              <p
                className="text-base leading-loose mb-8"
                style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}
              >
                We're a small team and we aim to respond to all queries within one business day. For order-related queries — shipping, tracking, returns — please contact Takealot directly through your order page.
              </p>

              <div className="space-y-8">
                {/* Email */}
                <div>
                  <p className="label-eyebrow mb-2" style={{ color: 'var(--ember)' }}>Email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-lg font-medium transition-opacity hover:opacity-70"
                    style={{ color: 'var(--charcoal-text)' }}
                    data-testid="link-contact-email"
                  >
                    {SITE.email}
                  </a>
                  <p className="text-sm mt-1" style={{ color: 'rgba(var(--charcoal-rgb),0.5)' }}>
                    Best for product and general enquiries.
                  </p>
                </div>

                {/* Phone */}
                <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-8">
                  <p className="label-eyebrow mb-2" style={{ color: 'var(--ember)' }}>Phone</p>
                  <a
                    href={`tel:${SITE.phoneLink}`}
                    className="text-lg font-medium transition-opacity hover:opacity-70"
                    style={{ color: 'var(--charcoal-text)' }}
                    data-testid="link-contact-phone"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <p className="text-sm mt-1" style={{ color: 'rgba(var(--charcoal-rgb),0.5)' }}>
                    Monday to Friday, 9am – 5pm SAST.
                  </p>
                </div>

                {/* Location */}
                <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-8">
                  <p className="label-eyebrow mb-2" style={{ color: 'var(--ember)' }}>Address</p>
                  <address
                    className="not-italic text-base leading-relaxed"
                    style={{ color: 'var(--charcoal-text)' }}
                    data-testid="text-contact-address"
                  >
                    7 Anna Street, HazelPark, Germiston, 1401
                  </address>
                  <p className="text-sm mt-1" style={{ color: 'rgba(var(--charcoal-rgb),0.5)' }}>
                    South Africa
                  </p>
                </div>
              </div>
            </div>
          </SectionFade>

          <SectionFade delay={150}>
            <div>
              {/* Takealot orders */}
              <div
                className="rounded-2xl p-8"
                style={{
                  backgroundColor: 'var(--ink)',
                  border: 'none',
                }}
              >
                <p className="label-eyebrow mb-3" style={{ color: 'var(--accent-on-ink)' }}>
                  Order Queries
                </p>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: 'rgba(var(--parchment-rgb),0.65)' }}
                >
                  For questions about your order — tracking, delivery, or returns — please contact Takealot through your order page. They manage fulfilment for all Haven One purchases.
                </p>
                <a
                  href={SITE.takealotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium transition-opacity hover:opacity-70"
                  style={{ color: 'var(--accent-on-ink)' }}
                  data-testid="link-contact-takealot"
                >
                  Go to our Takealot storefront
                  <svg className="ml-1.5 w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
