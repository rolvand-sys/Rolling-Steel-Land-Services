import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, MapPin, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export function WorkGallery() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.gallery;
  const photos = cms.workPhotos;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="our-work" className="bg-[#F5F5F6] py-16 sm:py-22 border-b border-[#D4D4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--cv-primary-ink)]">
            <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{sec.kicker[language]}</span>
          </p>
          <h2
            className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#111113] leading-[1.06]"
            style={{ textWrap: 'balance' }}
          >
            {sec.title[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#18181B]/80 leading-relaxed">
            {sec.subtitle[language]}
          </p>
        </div>

        {/* 12-Photo Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => {
            const title = language === 'es' ? photo.titleEs : photo.titleEn;
            const location = language === 'es' ? photo.locationEs : photo.locationEn;
            const caption = language === 'es' ? photo.captionEs : photo.captionEn;
            const isBroken = brokenImages[photo.id] || !photo.url;

            return (
              <article
                key={photo.id}
                className="group bg-white border border-[#D4D4D8] rounded-xl overflow-hidden flex flex-col shadow-sm hover:border-[var(--cv-primary)]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${t.gallery.zoomLabel}: ${title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--cv-dark-surface)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-primary)]"
                >
                  {isBroken ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#F5F5F6] p-4">
                      <BrandMark size="md" />
                      <span className="text-xs font-medium text-[#898989]">
                        {t.gallery.fallbackLabel}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={resolveAssetUrl(photo.url)}
                      alt={`${title} — ${location}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [photo.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  )}

                  <span
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/65 text-white border border-white/25 opacity-85 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--cv-primary-ink)]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{location}</span>
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#898989] tabular-nums">
                        {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#111113] leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A595F] leading-relaxed">
                      {caption}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'es' ? activePhoto.titleEs : activePhoto.titleEn}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="max-w-5xl w-full bg-[var(--cv-dark-card)] border border-white/15 rounded-xl overflow-hidden text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--cv-accent)] truncate">
                  {language === 'es' ? activePhoto.locationEs : activePhoto.locationEn}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold truncate">
                  {language === 'es' ? activePhoto.titleEs : activePhoto.titleEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/20 text-neutral-300 hover:text-white hover:border-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              {brokenImages[activePhoto.id] || !activePhoto.url ? (
                <div className="py-20 flex flex-col items-center gap-3 text-neutral-400">
                  <BrandMark size="lg" />
                  <span className="text-sm">{t.gallery.fallbackLabel}</span>
                </div>
              ) : (
                <img
                  src={resolveAssetUrl(activePhoto.url)}
                  alt={language === 'es' ? activePhoto.titleEs : activePhoto.titleEn}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full object-contain"
                />
              )}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    aria-label={t.gallery.prevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#111113] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                    aria-label={t.gallery.nextPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#111113] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[var(--cv-dark-surface)] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-neutral-200">
              <p>{language === 'es' ? activePhoto.captionEs : activePhoto.captionEn}</p>
              <span className="font-mono text-xs text-[var(--cv-accent)] tabular-nums shrink-0">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
