import { Link } from 'react-router-dom';
import { Globe, AppWindow, Database, Workflow, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CtaBanner } from '../components/CtaBanner';
import { PageMeta } from '../components/PageMeta';

export function ServicesPage() {
  const { t } = useLanguage();
  const categoryIcons = [Globe, AppWindow, Database, Workflow];

  return (
    <>
      <PageMeta title={t.meta.servicesTitle} description={t.servicesPage.subtitle} />

      {/* Page Header */}
      <section className="bg-[#ECF0F3] dark:bg-[#212428] py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E85D04] dark:text-[#FF7A1A] tracking-wide mb-2.5">
              {t.servicesPage.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.servicesPage.title}
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
              {t.servicesPage.subtitle}
            </p>
            <p className="mt-3 text-xs sm:text-sm text-[#64748B] dark:text-[#878E99] leading-relaxed">
              {t.servicesPage.scopeNote}
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {t.servicesPage.categories.map((category, idx) => {
            const Icon = categoryIcons[idx] ?? Globe;
            return (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-24 df-card-static rounded-2xl p-5 sm:p-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-300/60 dark:border-white/10">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="df-icon-box w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A]" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-semibold text-[#64748B] dark:text-[#878E99] tabular-nums">
                        {category.number}
                      </span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white">
                      {category.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      to={`/contact?service=${encodeURIComponent(category.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>{t.servicesPage.requestQuote}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="df-card rounded-xl p-4 sm:p-5"
                    >
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#168F87] mt-1 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="font-display text-sm sm:text-base font-bold text-[#1E2125] dark:text-white">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
