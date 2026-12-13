import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="py-10 sm:py-12 lg:py-14 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#10253D] bg-architectural-grid-dark px-5 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12">
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight">
              {t.ctaBanner.headline}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.ctaBanner.subtitle}
            </p>
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#10253D]"
              >
                <span>{t.ctaBanner.button}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-[#DDF3EF] bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.ctaBanner.whatsappButton}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
