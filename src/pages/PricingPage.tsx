import { Link } from 'react-router-dom';
import { Check, ArrowRight, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CtaBanner } from '../components/CtaBanner';
import { PageMeta } from '../components/PageMeta';

export function PricingPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta title={t.meta.pricingTitle} description={t.pricingPage.subtitle} />

      {/* Page Header */}
      <section className="bg-[#ECF0F3] dark:bg-[#212428] py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E85D04] dark:text-[#FF7A1A] tracking-wide mb-2.5">
              {t.pricingPage.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.pricingPage.title}
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
              {t.pricingPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {t.pricingPage.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  pkg.highlighted
                    ? 'bg-[#0D245C] text-white border border-[#0D245C] shadow-xl'
                    : 'df-card text-[#3C3E41] dark:text-[#C4CFDE]'
                }`}
              >
                <div>
                  <h2
                    className={`font-display text-xl font-bold ${
                      pkg.highlighted ? 'text-white' : 'text-[#1E2125] dark:text-white'
                    }`}
                  >
                    {pkg.name}
                  </h2>

                  <div
                    className={`mt-4 pb-5 border-b ${
                      pkg.highlighted
                        ? 'border-white/15'
                        : 'border-slate-300/60 dark:border-white/10'
                    }`}
                  >
                    <span
                      className={`block text-xs font-medium mb-1 ${
                        pkg.highlighted ? 'text-[#FF7A1A]' : 'text-[#E85D04] dark:text-[#FF7A1A]'
                      }`}
                    >
                      {t.pricingPage.startingAt}
                    </span>
                    <p
                      className={`font-display text-3xl font-bold tabular-nums tracking-tight ${
                        pkg.highlighted ? 'text-white' : 'text-[#1E2125] dark:text-white'
                      }`}
                    >
                      {pkg.price}
                    </p>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        pkg.highlighted ? 'text-slate-300' : 'text-[#64748B] dark:text-[#878E99]'
                      }`}
                    >
                      {pkg.summary}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            pkg.highlighted ? 'text-[#FF7A1A]' : 'text-[#168F87]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-7 pt-5 border-t ${
                    pkg.highlighted
                      ? 'border-white/15'
                      : 'border-slate-300/60 dark:border-white/10'
                  }`}
                >
                  <Link
                    to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      pkg.highlighted
                        ? 'bg-[#E85D04] hover:bg-[#D14E00] text-white'
                        : 'df-btn-sculpted'
                    }`}
                  >
                    <span>{t.pricingPage.selectPackageCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Indicative Pricing Disclaimer & Custom Quote CTA */}
          <div className="mt-8 df-card-static rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <Info className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#1E2125] dark:text-white">
                  {t.pricingPage.disclaimer}
                </p>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#878E99] leading-relaxed">
                  {t.pricingPage.exclusionNote}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>{t.pricingPage.requestCustomQuote}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
