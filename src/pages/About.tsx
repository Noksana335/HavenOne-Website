import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

export default function About() {
  return (
    <main data-testid="page-about">
      {/* Header */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="About page header"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="label-eyebrow mb-4" style={{ color: 'var(--accent-on-ink)' }}>
            Our Story
          </p>
          <h1
            className="font-display max-w-xl"
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              color: 'var(--parchment)',
              fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
              fontWeight: 400,
            }}
          >
            A small brand with a quiet{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent-on-ink)' }}>purpose.</em>
          </h1>
        </div>
      </section>

      {/* Story body */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="Haven One story"
        data-testid="section-about-story"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <SectionFade>
            <div>
              <p
                className="text-xs mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded"
                style={{
                  backgroundColor: 'rgba(var(--ember-rgb),0.1)',
                  color: 'var(--ember)',
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '0.06em',
                }}
              >
               
              </p>
              <h2
                className="font-display mb-6"
                style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  color: 'var(--charcoal-text)',
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  fontWeight: 400,
                }}
              >
                Started from the need for something dependable.
              </h2>
              <div
                className="space-y-5 text-base leading-loose"
                style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}
              >
                <p>
                  Haven One was started in South Africa by people who noticed a gap in the everyday home market. Not in gadgets or decor but in the simple, functional things you reach for on a cold evening, or when the power goes out, or when you want a cup of tea that's still warm an hour later.
                </p>
                <p>
                  We believe home comfort isn't about luxury. It's about reliability. A hot water bottle that doesn't leak. A flask that actually keeps your coffee hot until lunch. A light that holds its charge through load-shedding without needing to be babied.
                </p>
                <p>
                  We're a small team, and we intend to stay that way. Every product we add to the range has to earn its place it has to be something we'd genuinely want in our own homes before we'd offer it to yours.
                </p>
              </div>
            </div>
          </SectionFade>

          <SectionFade delay={150}>
            <div className="space-y-10">
              <div>
                <h3
                  className="font-display mb-3"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.25rem',
                    fontWeight: 400,
                  }}
                >
                  What we stand for
                </h3>
                <p
                  className="text-base leading-loose"
                  style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}
                >
                  Quality without pretension. We're not trying to reinvent the hot water bottle we're trying to make sure you never think twice about it.
                </p>
              </div>

              <div
                style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }}
                className="pt-10"
              >
                <h3
                  className="font-display mb-3"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.25rem',
                    fontWeight: 400,
                  }}
                >
                  Why Takealot?
                </h3>
                <p
                  className="text-base leading-loose"
                  style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}
                >
                  We sell through Takealot because it's the most trusted marketplace in South Africa. Their logistics, returns process, and reach across the country mean we can focus on making good products, and our customers get the delivery and service reliability they expect.
                </p>
                <a
                  href={SITE.takealotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-5 text-sm font-medium transition-opacity hover:opacity-70"
                  style={{ color: 'var(--ember)' }}
                  data-testid="link-about-takealot"
                >
                  View our Takealot store
                  <svg className="ml-1.5 w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <div
                style={{ borderTop: '1px solid rgba(var(--charcoal-rgb),0.1)' }}
                className="pt-10"
              >
                <h3
                  className="font-display mb-3"
                  style={{
                    fontFamily: "'Fraunces', Georgia, serif",
                    color: 'var(--charcoal-text)',
                    fontSize: '1.25rem',
                    fontWeight: 400,
                  }}
                >
                  Made for South African homes
                </h3>
                <p
                  className="text-base leading-loose"
                  style={{ color: 'rgba(var(--charcoal-rgb),0.72)' }}
                >
                  Whether you're in Joburg or the Cape, our products are chosen with South African conditions in mind cold Highveld winters, unpredictable electricity, and the simple pleasure of having everything you need for a good evening at home.
                </p>
              </div>
            </div>
          </SectionFade>
        </div>
      </section>

      {/* Values strip */}
      <section
        className="py-16"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="Brand values"
        data-testid="section-values"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                label: 'Dependable',
                body: 'Products that do what they say, every time.',
              },
              {
                label: 'Considered',
                body: 'Nothing in the range without a reason for being there.',
              },
              {
                label: 'South African',
                body: 'Built for our homes, sold through our best marketplace.',
              },
            ].map((value) => (
              <div key={value.label}>
                <p
                  className="label-eyebrow mb-3"
                  style={{ color: 'var(--accent-on-ink)' }}
                >
                  {value.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(var(--parchment-rgb),0.65)' }}>
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
