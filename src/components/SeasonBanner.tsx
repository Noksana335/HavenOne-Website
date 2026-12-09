import { SITE } from '@/config/site';
import { COPY } from '@/config/season';

/** Thin announcement strip above the menu. Text lives in src/config/season.ts. */
export default function SeasonBanner() {
  if (!COPY.banner) return null;
  return (
    <div
      className="w-full text-center px-4 py-2.5 text-xs sm:text-sm"
      style={{ backgroundColor: 'var(--sun)', color: 'var(--charcoal-text)', fontFamily: "'Inter', sans-serif" }}
      data-testid="season-banner"
    >
      <span className="font-medium">{COPY.banner.text}</span>{' '}
      <a
        href={SITE.takealotUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 font-semibold whitespace-nowrap hover:opacity-70"
        data-testid="link-banner-takealot"
      >
        {COPY.banner.cta} →
      </a>
    </div>
  );
}
