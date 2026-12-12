import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#10253D] bg-architectural-grid-dark px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              {t.ctaBanner.headline}
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {t.ctaBanner.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#10253D]"
              >
                <span>{t.ctaBanner.button}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#DDF3EF] bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap"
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
