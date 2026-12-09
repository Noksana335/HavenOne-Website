import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

export default function Privacy() {
  return (
    <main data-testid="page-privacy">
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Privacy policy header"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>
            Legal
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
            Privacy Policy
          </h1>
        </div>
      </section>

      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        data-testid="section-privacy-content"
      >
        <div className="max-w-3xl mx-auto px-6">
          <SectionFade>
            <p
              className="text-xs mb-10 inline-flex items-center gap-2 px-3 py-1.5 rounded"
              style={{
                backgroundColor: 'rgba(var(--ember-rgb),0.1)',
                color: 'var(--ember)',
                fontFamily: "'Inter', sans-serif",
                letterSpacing: '0.06em',
              }}
            >
              TEMPLATE POLICY — Review with a legal advisor and update before publishing. POPIA-aligned.
            </p>

            <div className="space-y-10 text-base leading-loose" style={{ color: 'rgba(var(--charcoal-rgb),0.75)' }}>

              <div>
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Who we are
                </h2>
                <p>
                  Haven One is a South African home-appliance brand operating at {SITE.address}. This Privacy Policy explains what information we collect when you visit this website, how we use it, and your rights under the Protection of Personal Information Act, 4 of 2013 (POPIA).
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  What information we collect
                </h2>
                <p>
                  This website does not offer user accounts, does not have a checkout, and does not collect personal information through any forms. We may collect limited, anonymised data through website analytics tools (such as page view counts and general traffic patterns) purely to understand how the site is being used and to improve it.
                </p>
                <p className="mt-4">
                  We may use cookies or similar technologies for analytics purposes only. No personally identifying information is stored in these cookies.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  How we use information
                </h2>
                <p>
                  Any analytics data collected is used solely to understand site traffic and improve user experience. We do not sell, share, or disclose any data to third parties except as required by law.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Third-party services
                </h2>
                <p>
                  This website may include links to our Takealot storefront and social media pages. Once you navigate away from this site, you are subject to those platforms' respective privacy policies. We recommend reviewing Takealot's privacy policy before making a purchase.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Your rights under POPIA
                </h2>
                <p>
                  Under the Protection of Personal Information Act, you have the right to access any personal information we hold about you, to request its correction, and to request its deletion. Given that this website collects no personal information directly, these rights are limited in scope, but we take them seriously.
                </p>
                <p className="mt-4">
                  To exercise any of these rights or to make a data-related query, contact our Information Officer at{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="underline underline-offset-2 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--ember)' }}
                    data-testid="link-privacy-email"
                  >
                    {SITE.email}
                  </a>
                  .
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Changes to this policy
                </h2>
                <p>
                  We may update this policy from time to time. Any updates will be published on this page. This policy was last reviewed on 26 November 2026.
                </p>
              </div>

            </div>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
