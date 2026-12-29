import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const GOOGLE_PROFILE_URL = 'https://share.google/UUmzm2POXWrPx5I28';
const FACEBOOK_PROFILE_URL = 'https://www.facebook.com/profile.php?id=61571882613971';
const STREET_ADDRESS = '17105 78th Rd N';
const CITY_ZIP = 'Loxahatchee, FL 33470';
const SERVICE_BASE_TAG = 'Loxahatchee · The Acreage · South Florida';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : ['Loxahatchee', 'The Acreage', 'West Palm Beach', 'Wellington', 'Royal Palm Beach', 'Palm Beach Gardens', 'Jupiter', 'South Florida'];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[var(--cv-dark-surface)] text-[#F4F6F7] border-t border-[var(--cv-accent)]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Service Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <span className="inline-flex items-center justify-center rounded-lg bg-[#000000] border border-[var(--cv-accent)]/70 px-1.5 py-1 shadow-sm shrink-0">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-10 w-auto max-w-[60px] rounded-[4px] object-contain"
                  />
                </span>
              ) : (
                <BrandMark size="md" />
              )}
              <div>
                <p className="font-display text-lg text-white leading-tight">
                  {biz.businessName}
                </p>
                <p className="text-xs text-[var(--cv-accent)] font-medium mt-0.5">
                  {SERVICE_BASE_TAG}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F4F6F7]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--cv-accent)]">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#F4F6F7]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[var(--cv-accent)] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[var(--cv-accent)] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#F4F6F7]/85">
                <MapPin className="w-4 h-4 text-[var(--cv-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {STREET_ADDRESS}, {CITY_ZIP}
                </span>
              </li>

              <li className="flex items-center gap-2 text-[#F4F6F7]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[var(--cv-light-green)] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  {language === 'es'
                    ? 'Con Licencia y Seguro · Calificación A BBB'
                    : 'Licensed & Insured · A-Rated BBB'}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--cv-accent)]">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#F4F6F7]/90">
              <Clock
                className="w-4 h-4 text-[var(--cv-light-green)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#F4F6F7]/75 mt-1">
                  {language === 'es'
                    ? 'Evaluaciones y presupuestos gratuitos en sitio.'
                    : 'Complimentary on-site estimates across South FL.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--cv-accent)] hover:text-white transition-colors"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={FACEBOOK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--cv-light-green)] hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--cv-accent)]">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#F4F6F7]/85">
              <li>
                <a href="#estimator" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage Card */}
        <div className="bg-[var(--cv-dark-card)] border border-white/15 rounded-xl overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <MapPin className="w-4 h-4 text-[var(--cv-accent)]" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · {biz.serviceArea}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-3 py-1.5 text-xs font-bold transition-colors"
              >
                <span>{language === 'es' ? 'Ver Perfil Google' : 'Google Business Profile'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/25 hover:border-[var(--cv-accent)] text-[#F4F6F7] hover:text-[var(--cv-accent)] px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0B0B0D] via-[#111113] to-[#1B1C20]">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-medium text-[#F5F5F6]">
                {language === 'es'
                  ? 'Calidad sobre la que puedes construir: limpieza de terrenos, triturado forestal, nivelación, excavación, plataformas para casa o RV, alcantarillas y entrega de materiales en el Sur de Florida.'
                  : 'Quality you can build on: land clearing, forestry mulching, grading, excavation, house & RV pads, culvert installation, demolition & material delivery across South Florida.'}
              </p>
              <p className="text-xs text-[#F5F5F6]/75">
                {language === 'es'
                  ? 'Agenda una visita gratuita en sitio en el calendario o llama directamente al (561) 388-0059.'
                  : 'Schedule your free on-site walkthrough on the calendar or call Ian McCoy directly at (561) 388-0059.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cityBadges.map((city) => (
                <span
                  key={city}
                  className="rounded bg-[#06090A]/90 border border-[var(--cv-accent)]/40 px-2.5 py-1 text-xs font-medium text-[#F4F6F7]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#898989]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#F4F6F7]/80">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] border border-[var(--cv-accent)]/55 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-[var(--cv-accent)]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cv-dark-card)] hover:bg-[var(--cv-primary)] border border-[var(--cv-accent)]/40 hover:border-[var(--cv-primary)] px-3 py-1.5 text-xs font-semibold text-[#F4F6F7] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F6F7]/80 hover:text-[var(--cv-accent)] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F6F7]/80 hover:text-[var(--cv-accent)] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
