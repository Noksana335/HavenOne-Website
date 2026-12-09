import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

export default function Terms() {
  return (
    <main data-testid="page-terms">
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Terms page header"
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
            Terms &amp; Conditions
          </h1>
        </div>
      </section>

      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        data-testid="section-terms-content"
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
              Governing law: South Africa.
            </p>

            <div className="space-y-10 text-base leading-loose" style={{ color: 'rgba(var(--charcoal-rgb),0.75)' }}>

              <div>
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Acceptance of terms
                </h2>
                <p>
                  By accessing and using this website (haven-one.co.za or any subdomain thereof), you accept these Terms and Conditions in full. If you do not agree, please do not use this website.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Acceptable use
                </h2>
                <p>
                  You may use this website for lawful purposes only. You may not use this website in any way that is unlawful, harmful, fraudulent, or abusive, or that could damage the reputation of Haven One or any third party.
                </p>
                <p className="mt-4">
                  You may not attempt to gain unauthorised access to any part of this website or its underlying infrastructure.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Intellectual property
                </h2>
                <p>
                  All content on this website — including text, photography, brand identity, product names, and design is the intellectual property of Haven One unless otherwise stated. You may not reproduce, distribute, or use any content from this site without prior written permission.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  No commercial transactions on this website
                </h2>
                <p>
                  This website is an informational brand site only. No products are sold directly through this website. All purchases are made through Haven One's Takealot storefront and are subject to Takealot's terms and conditions.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Disclaimer
                </h2>
                <p>
                  The information on this website is provided in good faith and is believed to be accurate at the time of publication. Haven One makes no warranty, express or implied, as to the completeness, accuracy, or suitability of the information for any particular purpose.
                </p>
                <p className="mt-4">
                  To the extent permitted by South African law, Haven One excludes all liability for loss or damage arising from the use of, or reliance on, information on this website.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  External links
                </h2>
                <p>
                  This website contains links to external sites, including our Takealot storefront and social media pages. Haven One is not responsible for the content or practices of external websites.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Governing law
                </h2>
                <p>
                  These Terms and Conditions are governed by the laws of the Republic of South Africa. Any disputes arising from or related to the use of this website shall be subject to the exclusive jurisdiction of the South African courts.
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }} className="pt-10">
                <h2
                  className="font-display mb-4"
                  style={{ fontFamily: "'Fraunces', Georgia, serif", color: 'var(--charcoal-text)', fontSize: '1.4rem', fontWeight: 400 }}
                >
                  Contact
                </h2>
                <p>
                  For any legal queries related to this website, contact{' '}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="underline underline-offset-2 transition-opacity hover:opacity-70"
                    style={{ color: 'var(--ember)' }}
                    data-testid="link-terms-email"
                  >
                    {SITE.email}
                  </a>
                  .
                </p>
                <p className="mt-4 text-sm" style={{ color: 'rgba(var(--charcoal-rgb),0.55)' }}>
                  Last updated: 26 November 2026
                </p>
              </div>

            </div>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
