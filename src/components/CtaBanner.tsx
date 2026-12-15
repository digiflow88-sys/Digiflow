import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="df-section-divider py-10 sm:py-12 lg:py-14 bg-[#ECF0F3] dark:bg-[#212428]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="df-card-static rounded-2xl px-5 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.ctaBanner.headline}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
              {t.ctaBanner.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D245C]"
            >
              <span>{t.ctaBanner.button}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="df-btn-sculpted inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.ctaBanner.whatsappButton}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
