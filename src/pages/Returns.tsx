import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

export default function Returns() {
  return (
    <main data-testid="page-returns">
      {/* Header */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Returns page header"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="label-eyebrow mb-4" style={{ color: 'var(--ember)' }}>
            Returns &amp; Exchanges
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
            Returns &amp; Exchanges Policy
          </h1>
        </div>
      </section>

      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="Returns policy content"
        data-testid="section-returns-content"
      >
        <div className="max-w-3xl mx-auto px-6">
          <SectionFade>
            <p
              className="text-xs mb-10 inline-flex items-center gap-2 px-3 py-1.5 rounded"
              style={{
                backgroundColor: 'rgba(201,124,75,0.1)',
                color: 'var(--ember)',
                fontFamily: "'Inter', sans-serif",
                letterSpacing: '0.06em',
              }}
            >
              PLACEHOLDER POLICY — Review and confirm all specifics before publishing
            </p>

            <div className="space-y-10 text-base leading-loose" style={{ color: 'rgba(42,38,34,0.75)' }}>
              <div>
                <h2
                  className="font-display mb-4"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.4rem',
                    fontWeight: 400,
                  }}
                >
                  How returns work
                </h2>
                <p>
                  All Haven One products are sold through our Takealot storefront. This means your purchase is subject to Takealot's standard return and exchange policy, which is one of South Africa's most customer-friendly.
                </p>
                <p className="mt-4">
                  To initiate a return, log into your Takealot account, navigate to your order history, and select the relevant item. Takealot will guide you through the return process, including arranging collection if needed.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(42,38,34,0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.4rem',
                    fontWeight: 400,
                  }}
                >
                  Return window
                </h2>
                <p>
                  Takealot accepts returns within{' '}
                  <strong style={{ color: 'var(--charcoal-text)' }}>30 Days</strong>{' '}
                  of delivery for unused items in their original packaging. Faulty or damaged items can be returned outside this window — please contact Takealot immediately if your order arrives damaged.
                </p>

              </div>

              <div style={{ borderTop: '1px solid rgba(42,38,34,0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.4rem',
                    fontWeight: 400,
                  }}
                >
                  Faulty products
                </h2>
                <p>
                  If you receive a product that is faulty or not as described, you are entitled to a replacement or full refund. Log the issue through your Takealot order or contact us at{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="underline underline-offset-2 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--ember)' }}
                  >
                    {SITE.email}
                  </a>{' '}
                  and we will help resolve it promptly.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(42,38,34,0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.4rem',
                    fontWeight: 400,
                  }}
                >
                  Haven One's additional commitment
                </h2>
                <p>
                  Beyond Takealot's standard policy, Haven One stands behind the quality of everything in our range. If you experience a problem with a Haven One product that falls outside the standard return window, please reach out to us directly. We will assess the situation and work with you toward a fair resolution.
                </p>
                <p className="mt-4">
                  Our aim is simple: you should never feel stuck with something that doesn't work.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(42,38,34,0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.4rem',
                    fontWeight: 400,
                  }}
                >
                  Contact
                </h2>
                <p>
                  For Haven One-specific queries about a return or exchange, email us at{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="underline underline-offset-2 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--ember)' }}
                    data-testid="link-returns-email"
                  >
                    {SITE.email}
                  </a>
                  . For all order and logistics queries, please use your Takealot account.
                </p>
              </div>
            </div>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
