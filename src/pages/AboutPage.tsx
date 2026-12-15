import { useState } from 'react';
import { Check, Target, Eye, Compass, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CtaBanner } from '../components/CtaBanner';
import { PageMeta } from '../components/PageMeta';

export function AboutPage() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <>
      <PageMeta title={t.meta.aboutTitle} description={t.about.intro1} />

      {/* Header + Overview */}
      <section className="bg-[#ECF0F3] dark:bg-[#212428] py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#E85D04] dark:text-[#FF7A1A] tracking-wide mb-2.5">
                {t.about.eyebrow}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E2125] dark:text-white tracking-tight">
                {t.about.title}
              </h1>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                {t.about.intro1}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#64748B] dark:text-[#878E99] leading-relaxed">
                {t.about.intro2}
              </p>

              <div className="mt-7 pt-6 border-t border-slate-300/70 dark:border-white/10">
                <h2 className="text-xs font-semibold text-[#64748B] dark:text-[#878E99] mb-3">
                  {t.about.servingLabel}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#3C3E41] dark:text-[#C4CFDE]">
                  {t.about.servingItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="df-card-static w-full rounded-2xl p-3 min-h-[260px]">
                <div className="w-full h-full rounded-xl overflow-hidden bg-[#0D245C]">
                  {!imageError ? (
                    <img
                      src="/src/assets/images/hero_digital_architecture_1797062353684.jpg"
                      alt="DigiFlow Solutions architectural workspace"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white text-center">
                      <Cpu className="w-10 h-10 text-[#FF7A1A] mb-3" aria-hidden="true" />
                      <p className="font-display text-lg font-bold">DigiFlow Solutions</p>
                      <p className="text-xs text-slate-300 mt-1">{t.meta.tagline}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="df-card rounded-2xl p-6">
              <div className="df-icon-box w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E2125] dark:text-white">
                {t.about.missionTitle}
              </h2>
              <p className="mt-2.5 text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                {t.about.missionText}
              </p>
            </div>

            <div className="df-card rounded-2xl p-6">
              <div className="df-icon-box w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-5 h-5 text-[#168F87]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E2125] dark:text-white">
                {t.about.visionTitle}
              </h2>
              <p className="mt-2.5 text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                {t.about.visionText}
              </p>
            </div>

            <div className="df-card rounded-2xl p-6">
              <div className="df-icon-box w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Compass className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E2125] dark:text-white">
                {t.about.approachTitle}
              </h2>
              <p className="mt-2.5 text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                {t.about.approachText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology We Use */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.about.techTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#64748B] dark:text-[#878E99] leading-relaxed">
              {t.about.techSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.about.techItems.map((tech, idx) => (
              <div
                key={tech.name}
                className="df-card rounded-xl p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-display text-base font-bold text-[#0D245C] dark:text-white">
                    {tech.name}
                  </span>
                  <span className="text-xs font-medium text-[#E85D04] dark:text-[#FF7A1A] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                  {tech.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
