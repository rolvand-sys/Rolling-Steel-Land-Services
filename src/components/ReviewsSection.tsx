import { ExternalLink, MapPin, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const GOOGLE_PROFILE_URL = 'https://share.google/UUmzm2POXWrPx5I28';
const FACEBOOK_PROFILE_URL = 'https://www.facebook.com/profile.php?id=61571882613971';

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const rating = cms.business.googleRating || 5.0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#F4F6F7] py-16 sm:py-22 border-b border-[var(--cv-accent)]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[var(--cv-accent)]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl tracking-tight text-white leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#F4F6F7]/85 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          <div className="bg-[var(--cv-dark-card)] border border-[var(--cv-accent)]/35 rounded-xl px-5 py-4 flex items-center gap-4 shrink-0 self-start md:self-auto shadow-lg">
            <div>
              <p className="font-display text-3xl text-[var(--cv-accent)] leading-none tabular-nums">
                {rating.toFixed(1)}
              </p>
              <div className="flex items-center gap-0.5 text-[var(--cv-accent)] mt-1" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
            <div className="border-l border-white/15 pl-4 text-xs">
              <p className="font-semibold text-white">
                {cms.business.googleRatingLabel[language]}
              </p>
              <p className="text-[#F5F5F6]/75 mt-0.5">
                {language === 'es' ? 'Loxahatchee y Sur de Florida' : 'Loxahatchee & South Florida'}
              </p>
            </div>
          </div>
        </div>

        {/* 6 Undated Reviews Grid (Symmetrical 3x2 — NO dates rendered) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cms.reviews.map((review) => {
            const text = language === 'es' ? review.textEs : review.textEn;

            return (
              <article
                key={review.id}
                className="bg-[var(--cv-dark-card)] border border-white/12 hover:border-[var(--cv-accent)]/40 transition-colors rounded-xl p-6 flex flex-col justify-between gap-5 shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-[var(--cv-accent)]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: Math.max(1, Math.min(5, review.rating || 5)) }).map(
                        (_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                        )
                      )}
                    </div>

                    <span className="text-[11px] font-medium text-[var(--cv-light-green)]">
                      {t.reviews.googleBadge}
                    </span>
                  </div>

                  <div className="relative">
                    <Quote
                      className="w-5 h-5 text-[var(--cv-accent)]/40 mb-2"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#F4F6F7]/92 leading-relaxed">{text}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-white">{review.author}</p>
                    <p className="text-[#F4F6F7]/70 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[var(--cv-accent)]" aria-hidden="true" />
                      <span>{review.location}</span>
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* External Profile Links (Google Business + Facebook) */}
        <div className="bg-[var(--cv-dark-card)] border border-white/15 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">{sec.leaveReviewNote[language]}</p>
            <p className="text-sm text-[#F4F6F7]/85 leading-relaxed">
              {language === 'es'
                ? 'Visita nuestro perfil de Google Business o Facebook para ver proyectos recientes y actualizaciones en Loxahatchee, The Acreage y todo el Sur de Florida.'
                : 'Visit our Google Business Profile or Facebook page to view more customer feedback and project updates across Loxahatchee, The Acreage & South Florida.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="font-mono text-xs font-semibold text-[var(--cv-accent)] mr-1">
              {rating.toFixed(1)}★ · Loxahatchee &amp; South Florida
            </span>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>{language === 'es' ? 'Perfil Google Business' : 'Google Business Profile'}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={FACEBOOK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/25 hover:border-[var(--cv-accent)] text-[#F4F6F7] hover:text-[var(--cv-accent)] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
