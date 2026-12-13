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
      <section className="bg-white border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#168F87] tracking-wide mb-2.5">
              {t.servicesPage.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10253D] tracking-tight">
              {t.servicesPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#253449] leading-relaxed">
              {t.servicesPage.subtitle}
            </p>
            <p className="mt-4 text-xs sm:text-sm text-[#738195] leading-relaxed">
              {t.servicesPage.scopeNote}
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {t.servicesPage.categories.map((category, idx) => {
            const Icon = categoryIcons[idx] ?? Globe;
            return (
              <div
                key={category.id}
                id={category.id}
                className="scroll-mt-24 bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#DDF3EF] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#168F87]" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-semibold text-[#738195] tabular-nums">
                        {category.number}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10253D]">
                      {category.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#253449] leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      to={`/contact?service=${encodeURIComponent(category.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10253D]"
                    >
                      <span>{t.servicesPage.requestQuote}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="bg-[#F5F7FA] border border-slate-200/80 rounded-xl p-5"
                    >
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#168F87] mt-1 shrink-0" aria-hidden="true" />
                        <div>
                          <h3 className="font-display text-base font-bold text-[#10253D]">
                            {item.name}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-[#253449] leading-relaxed">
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
