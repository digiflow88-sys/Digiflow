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
      <section className="bg-white border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#168F87] tracking-wide mb-2.5">
              {t.pricingPage.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10253D] tracking-tight">
              {t.pricingPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#253449] leading-relaxed">
              {t.pricingPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {t.pricingPage.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-8 flex flex-col justify-between transition-all ${
                  pkg.highlighted
                    ? 'bg-[#10253D] text-white border border-[#10253D] shadow-lg'
                    : 'bg-white text-[#253449] border border-slate-200/90'
                }`}
              >
                <div>
                  <h2
                    className={`font-display text-xl font-bold ${
                      pkg.highlighted ? 'text-white' : 'text-[#10253D]'
                    }`}
                  >
                    {pkg.name}
                  </h2>

                  <div className="mt-5 pb-6 border-b border-current/10">
                    <span
                      className={`block text-xs font-medium mb-1 ${
                        pkg.highlighted ? 'text-[#DDF3EF]' : 'text-[#738195]'
                      }`}
                    >
                      {t.pricingPage.startingAt}
                    </span>
                    <p
                      className={`font-display text-3xl font-bold tabular-nums tracking-tight ${
                        pkg.highlighted ? 'text-white' : 'text-[#10253D]'
                      }`}
                    >
                      {pkg.price}
                    </p>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        pkg.highlighted ? 'text-slate-300' : 'text-[#738195]'
                      }`}
                    >
                      {pkg.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            pkg.highlighted ? 'text-[#DDF3EF]' : 'text-[#168F87]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/10">
                  <Link
                    to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      pkg.highlighted
                        ? 'bg-[#168F87] hover:bg-[#127972] text-white'
                        : 'bg-[#10253D] hover:bg-[#173B59] text-white'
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
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <Info className="w-5 h-5 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#10253D]">
                  {t.pricingPage.disclaimer}
                </p>
                <p className="text-xs sm:text-sm text-[#738195] leading-relaxed">
                  {t.pricingPage.exclusionNote}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors whitespace-nowrap"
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
