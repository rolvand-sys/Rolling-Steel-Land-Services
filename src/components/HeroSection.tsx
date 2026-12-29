import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  selectedServiceId: string | null;
}

const GOOGLE_PROFILE_URL = 'https://share.google/UUmzm2POXWrPx5I28';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61571882613971';

export function HeroSection({ selectedServiceId }: HeroSectionProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const heroCopy = cms.sections.hero;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [acreage, setAcreage] = useState(t.hero.acreageOptions[1] ?? t.hero.acreageOptions[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeServiceLabel = useMemo(() => {
    if (!selectedServiceId) return null;
    const found = cms.services.find((s) => s.id === selectedServiceId);
    if (!found) return null;
    return language === 'es' ? found.titleEs : found.titleEn;
  }, [selectedServiceId, cms.services, language]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = phone.replace(/\D/g, '');
    if (!name.trim() || digitsOnly.length < 7 || !location.trim()) {
      setErrorMsg(t.hero.validationError);
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--cv-accent)]/35 bg-[#111113] text-[#F5F5F6]"
    >
      {/* Background Hero Field Image */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {biz.heroImageUrl && (
          <img
            src={resolveAssetUrl(biz.heroImageUrl)}
            alt={`${biz.businessName} — ${biz.primaryKeyword[language]}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/95 via-[#111113]/82 to-[#7F1D1D]/40"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: High-Impact Merriweather H1 & Brand Trust */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean Trust Metadata Strip (No Pills) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#F4F6F7]">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--cv-accent)] hover:underline"
              >
                <span className="flex items-center gap-0.5 text-[var(--cv-accent)]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </span>
                <span>
                  {biz.googleRating.toFixed(1)} · {biz.googleReviewCount}{' '}
                  {t.hero.googleReviewsSuffix}
                </span>
              </a>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--cv-light-green)]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{heroCopy.licensedLabel[language]}</span>
              </span>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <span className="text-white/85">{heroCopy.spanishBadge[language]}</span>
            </div>

            {/* Impactful Rubik H1 Display Headline */}
            <div className="space-y-5">
              <h1
                className="font-display font-extrabold tracking-[-0.03em] leading-[0.98] text-white"
                style={{ fontSize: 'clamp(3rem, 6.4vw, 5.4rem)', textWrap: 'balance' }}
              >
                {biz.primaryKeyword[language]}
              </h1>
              <p className="text-base sm:text-lg text-[#F4F6F7]/90 max-w-2xl leading-relaxed font-normal">
                {heroCopy.subheadline[language]}
              </p>
            </div>

            {/* Primary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors duration-150 shadow-lg whitespace-nowrap"
              >
                <span>{heroCopy.ctaEstimate[language]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#schedule"
                className="inline-flex items-center gap-2 bg-white hover:bg-[#FEF2F2] text-[#111113] font-bold text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 shadow-md whitespace-nowrap"
              >
                <CalendarDays
                  className="w-4 h-4 text-[var(--cv-primary-ink)] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.nav.schedule}</span>
              </a>

              {hasPhone ? (
                <a
                  href={biz.phoneHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openCallModal();
                  }}
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 text-[#F4F6F7] font-semibold text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <PhoneCall
                    className="w-4 h-4 text-[var(--cv-accent)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {heroCopy.ctaCall[language]} ·{' '}
                    <span className="font-mono tabular-nums">{biz.phone}</span>
                  </span>
                </a>
              ) : (
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 text-[#F4F6F7] font-semibold text-sm sm:text-base px-5 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare
                    className="w-4 h-4 text-[var(--cv-accent)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Facebook</span>
                </a>
              )}
            </div>

            {/* Service Coverage Bar */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#F4F6F7]/85">
              <MapPin className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-white">
                {heroCopy.serviceAreaPrefix[language]}:
              </span>
              <span>{biz.serviceArea}</span>
            </div>
          </div>

          {/* Right Column: Immediate On-Site Estimate Request Card */}
          <div id="site-visit-form" className="lg:col-span-5">
            <div className="bg-[var(--cv-dark-card)]/95 backdrop-blur-md border border-[var(--cv-accent)]/35 rounded-xl p-6 sm:p-7 shadow-2xl">
              {submitted ? (
                <div className="space-y-4 py-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-[var(--cv-accent)]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {t.hero.successTitle}
                  </h2>
                  <p className="text-sm text-[#F4F6F7]/85 leading-relaxed">
                    {t.hero.successMessage}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {hasPhone ? (
                      <a
                        href={biz.phoneHref}
                        onClick={(e) => {
                          e.preventDefault();
                          openCallModal();
                        }}
                        className="inline-flex items-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{biz.phone}</span>
                      </a>
                    ) : (
                      <a
                        href={FACEBOOK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm px-4 py-2.5 rounded-md transition-colors"
                      >
                        <span>Facebook</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setLocation('');
                      }}
                      className="text-xs font-semibold text-[#F4F6F7]/80 hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      {t.hero.successReset}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-bold text-white leading-tight">
                      {heroCopy.formTitle[language]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#F4F6F7]/80 leading-relaxed">
                      {heroCopy.formSubtitle[language]}
                    </p>
                  </div>

                  {activeServiceLabel && (
                    <div className="text-xs text-[#F4F6F7] bg-[#0A0E10]/90 border border-[var(--cv-accent)]/50 rounded-md px-3 py-2">
                      <span className="font-semibold text-[var(--cv-accent)]">
                        {t.hero.serviceFocusLabel}:{' '}
                      </span>
                      <span className="font-medium">{activeServiceLabel}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="hero-name"
                        className="block text-xs font-semibold text-[#F4F6F7] mb-1.5"
                      >
                        {t.hero.nameLabel}
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.hero.namePlaceholder}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/20 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-semibold text-[#F4F6F7] mb-1.5"
                      >
                        {t.hero.phoneLabel}
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.hero.phonePlaceholder}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/20 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white font-mono placeholder:text-neutral-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-location"
                        className="block text-xs font-semibold text-[#F4F6F7] mb-1.5"
                      >
                        {t.hero.locationLabel}
                      </label>
                      <input
                        id="hero-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder={t.hero.locationPlaceholder}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/20 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-acreage"
                        className="block text-xs font-semibold text-[#F4F6F7] mb-1.5"
                      >
                        {t.hero.acreageLabel}
                      </label>
                      <select
                        id="hero-acreage"
                        value={acreage}
                        onChange={(e) => setAcreage(e.target.value)}
                        className="w-full bg-[var(--cv-dark-surface)] border border-white/20 focus:border-[var(--cv-light-green)] focus:outline-none rounded-md px-3.5 py-2.5 text-sm text-white"
                      >
                        {t.hero.acreageOptions.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-[var(--cv-dark-surface)] text-white"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[var(--cv-accent)] font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-sm sm:text-base py-3 px-4 rounded-md transition-colors duration-150 cursor-pointer shadow-md"
                  >
                    {t.hero.submitButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
