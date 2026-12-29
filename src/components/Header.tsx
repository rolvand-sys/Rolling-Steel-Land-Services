import { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const navLinks = [
    { href: '#estimator', label: t.nav.estimator },
    { href: '#schedule', label: t.nav.schedule },
    { href: '#services', label: t.nav.services },
    { href: '#our-work', label: t.nav.ourWork },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#faq', label: t.nav.faq },
  ];

  const closeMenu = () => setMobileMenuOpen(false);
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D4D4D8] text-[#18181B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand Logo & Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cv-primary)] rounded-md"
        >
          {biz.logoUrl && !logoFailed ? (
            <span className="inline-flex items-center justify-center rounded-lg bg-[#000000] border border-[#F59E0B]/70 px-1.5 py-1 shadow-sm shrink-0">
              <img
                src={resolveAssetUrl(biz.logoUrl)}
                alt={biz.businessName}
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-9 sm:h-10 w-auto max-w-[56px] rounded-[4px] object-contain"
              />
            </span>
          ) : (
            <BrandMark size="md" variant="light" />
          )}
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base lg:text-lg tracking-tight text-[#111113] whitespace-nowrap">
              {biz.businessName}
            </span>
            <span className="text-[11px] font-medium text-[#4A595F] hidden sm:block mt-0.5 whitespace-nowrap">
              {biz.cityState} ·{' '}
              {language === 'es' ? 'Desbroce y Caminos' : 'Mulching & Land Management'}
            </span>
          </div>
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold text-[#18181B]/85"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[var(--cv-primary)] transition-colors whitespace-nowrap py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Cluster: Bilingual Toggle + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Cambiar a Español' : 'Switch to English'}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md border border-[#D4D4D8] hover:border-[var(--cv-primary)] bg-[#F5F5F6] text-xs font-semibold text-[#18181B] transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--cv-primary)] shrink-0" aria-hidden="true" />
            <span>{language === 'en' ? 'ES' : 'EN'}</span>
          </button>

          {hasPhone ? (
            <a
              href={biz.phoneHref}
              onClick={(e) => {
                e.preventDefault();
                openCallModal();
              }}
              className="inline-flex items-center gap-1.5 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-md transition-colors duration-150 whitespace-nowrap shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline font-mono tabular-nums">{biz.phone}</span>
              <span className="sm:hidden">{t.nav.callNow}</span>
            </a>
          ) : (
            <a
              href="#site-visit-form"
              className="inline-flex items-center gap-1.5 bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-md transition-colors duration-150 whitespace-nowrap shadow-sm"
            >
              <span>{t.nav.schedule}</span>
            </a>
          )}

          {/* Mobile Menu Button (< lg) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D4D4D8] text-[#18181B] hover:border-[var(--cv-primary)] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D4D4D8] bg-[#F5F5F6] px-4 py-4 space-y-2 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-md bg-white border border-[#D4D4D8] text-sm font-semibold text-[#18181B] hover:border-[var(--cv-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
