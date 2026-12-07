import { useState } from 'react';
import SectionFade from '@/components/SectionFade';
import { SITE } from '@/config/site';

interface FAQItem {
  question: string;
  answer: string;
  note?: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Where can I buy Haven One products?',
    answer:
      `All Haven One products are sold exclusively through our Takealot storefront. Visit ${SITE.takealotUrl} to browse what's currently available and place your order. We do not sell directly from this website.`,
  },
  {
    question: 'Do you deliver across South Africa?',
    answer:
      'Yes — delivery is handled entirely by Takealot and covers their full delivery network across South Africa. Delivery times and costs depend on your location and the option you select at checkout on Takealot. Typically, standard delivery takes 3–5 business days and express delivery is available in major centres.',
    note: 'PLACEHOLDER — confirm delivery timeframes with Takealot',
  },
  {
    question: 'What is the returns process?',
    answer:
      'Returns are managed through Takealot. If you\'re unhappy with your order or your product arrives damaged or faulty, you can log a return directly through your Takealot account within the return window. See our Returns & Exchanges page for a full overview, or visit the Takealot Help Centre for step-by-step guidance.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'At this stage, Haven One products are only available within South Africa through Takealot. International shipping is not currently offered.',
    note: 'PLACEHOLDER — update if this changes',
  },
  {
    question: 'What warranty do your products carry?',
    answer:
      `All Haven One products are covered by a ${SITE.warrantyPeriod} warranty against manufacturing defects. Electrical products such as the rechargeable light carry a ${SITE.electricalWarrantyPeriod} warranty. If a product is faulty within this period, please contact us directly at ${SITE.email} or log the issue through your Takealot order.`,
    note: 'PLACEHOLDER — confirm warranty periods before publishing',
  },
  {
    question: 'How do I know if a product is still in stock?',
    answer:
      'Stock availability is shown in real time on our Takealot product listings. If a product is marked as out of stock on Takealot, it may be temporarily unavailable — check back or contact us for an expected restock date.',
  },
  {
    question: 'Can I buy your products anywhere else?',
    answer:
      'At the moment, Takealot is our only sales channel. We may expand to additional platforms in the future, but for now all purchases go through our Takealot storefront.',
    note: 'PLACEHOLDER — update if additional stockists are added',
  },
  {
    question: 'Are your products safe for use with South African power?',
    answer:
      'Yes. All Haven One electrical products are designed for South African power standards (230V, 50Hz) and use the standard three-pin Type M plug unless otherwise specified.',
    note: 'PLACEHOLDER — confirm electrical specs per product',
  },
];

function FAQAccordionItem({ item, index }: { item: FAQItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{ borderBottom: '1px solid rgba(42,38,34,0.1)' }}
      data-testid={`faq-item-${index}`}
    >
      <button
        className="w-full flex items-start justify-between gap-6 py-6 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        data-testid={`button-faq-${index}`}
      >
        <span
          className="text-base font-medium leading-snug"
          style={{ color: 'var(--charcoal-text)', fontFamily: "'Inter', sans-serif" }}
        >
          {item.question}
        </span>
        <span
          className="flex-shrink-0 mt-0.5 transition-transform duration-200"
          style={{
            transform: open ? 'rotate(45deg)' : 'none',
            color: 'var(--ember)',
          }}
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 4v12M4 10h12" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      {open && (
        <div
          id={`faq-answer-${index}`}
          className="pb-6"
          data-testid={`faq-answer-${index}`}
        >
          <p
            className="text-base leading-loose"
            style={{ color: 'rgba(42,38,34,0.72)' }}
          >
            {item.answer}
          </p>
          {item.note && (
            <p
              className="mt-3 text-xs"
              style={{
                color: 'var(--ember)',
                backgroundColor: 'rgba(201,124,75,0.08)',
                padding: '6px 10px',
                borderRadius: '4px',
              }}
            >
              Note: {item.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <main data-testid="page-faq">
      {/* Header */}
      <section
        className="py-20"
        style={{ backgroundColor: 'var(--ink)' }}
        aria-label="FAQ page header"
      >
        <div className="max-w-6xl mx-auto px-6">
          <p className="label-eyebrow mb-4" style={{ color: 'var(--ember)' }}>
            Questions &amp; Answers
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
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      {/* FAQ content */}
      <section
        className="py-24"
        style={{ backgroundColor: 'var(--parchment)' }}
        aria-label="FAQ list"
        data-testid="section-faq-list"
      >
        <div className="max-w-3xl mx-auto px-6">
          <SectionFade>
            <div>
              {FAQ_ITEMS.map((item, i) => (
                <FAQAccordionItem key={i} item={item} index={i} />
              ))}
            </div>
          </SectionFade>

          <SectionFade delay={200}>
            <div
              className="mt-16 rounded-2xl p-8"
              style={{ backgroundColor: 'var(--paper)' }}
            >
              <p className="label-eyebrow mb-3" style={{ color: 'var(--ember)' }}>
                Still have a question?
              </p>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(42,38,34,0.65)' }}>
                We're happy to help. Reach out and we'll get back to you within one business day.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center px-6 py-3 rounded-lg font-medium text-sm transition-all duration-200 hover:opacity-90"
                style={{
                  backgroundColor: 'var(--ember)',
                  color: 'var(--paper)',
                  fontFamily: "'Inter', sans-serif",
                }}
                data-testid="link-faq-contact-email"
              >
                Email Us
              </a>
            </div>
          </SectionFade>
        </div>
      </section>
    </main>
  );
}
