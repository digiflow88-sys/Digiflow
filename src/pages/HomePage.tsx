import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  AppWindow,
  Database,
  Workflow,
  Wrench,
  Smartphone,
  Briefcase,
  Headphones,
  Layers,
  Cpu,
  MousePointerClick,
  BadgeDollarSign,
  MessageSquare,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioProjects, type ProjectItem } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { CtaBanner } from '../components/CtaBanner';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const trustIcons = [Wrench, Smartphone, Briefcase, Headphones];
  const serviceIcons = [Globe, AppWindow, Database, Workflow];
  const whyChooseIcons = [
    Layers,
    Cpu,
    MousePointerClick,
    BadgeDollarSign,
    MessageSquare,
    TrendingUp,
  ];

  const featuredProjects = portfolioProjects.slice(0, 3);

  return (
    <>
      <PageMeta title={t.meta.homeTitle} description={t.meta.homeDescription} />

      {/* 1. Hero Section */}
      <section className="relative bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="bg-architectural-grid">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-stretch">
              {/* Left Copy */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#168F87] tracking-wide mb-2.5 sm:mb-3">
                  {t.hero.categoryLabel}
                </p>

                <h1 className="font-display text-[1.65rem] sm:text-4xl lg:text-[2.85rem] font-bold text-[#10253D] leading-[1.18] tracking-tight max-w-2xl">
                  {t.hero.headline}
                </h1>

                <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-[1.0625rem] text-[#253449] leading-relaxed max-w-xl">
                  {t.hero.subheading}
                </p>

                <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10253D] focus-visible:ring-offset-2"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <Link
                    to="/portfolio"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-[#10253D] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87]"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </Link>
                </div>
              </div>

              {/* Right Technology Visual */}
              <div className="lg:col-span-5 flex">
                <div className="relative w-full rounded-2xl bg-gradient-to-br from-[#10253D] via-[#173B59] to-[#10253D] p-5 sm:p-6 text-white overflow-hidden border border-[#173B59] flex flex-col justify-between">
                  {/* Abstract Digital Network Vector Pattern */}
                  <svg
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                    viewBox="0 0 400 400"
                    fill="none"
                  >
                    <path
                      d="M40 80 L160 140 L290 70 L360 180 M80 260 L160 140 L240 280 L350 320 M160 140 L210 210 L290 70"
                      stroke="#DDF3EF"
                      strokeWidth="1.2"
                    />
                    <circle cx="40" cy="80" r="4" fill="#168F87" />
                    <circle cx="160" cy="140" r="5" fill="#DDF3EF" />
                    <circle cx="290" cy="70" r="4" fill="#168F87" />
                    <circle cx="360" cy="180" r="3.5" fill="#DDF3EF" />
                    <circle cx="80" cy="260" r="4" fill="#168F87" />
                    <circle cx="240" cy="280" r="4.5" fill="#DDF3EF" />
                    <circle cx="350" cy="320" r="3.5" fill="#168F87" />
                  </svg>

                  {/* Top Visual Header */}
                  <div className="relative z-10">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#DDF3EF]">
                      {t.hero.visualCaption}
                    </span>
                    <h2 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white">
                      {t.hero.visualTitle}
                    </h2>
                  </div>

                  {/* Floating Structured Interface Modules */}
                  <div className="relative z-10 mt-4 space-y-2.5">
                    {t.hero.visualModules.map((mod, idx) => {
                      const ModuleIcon = [Globe, Database, Workflow][idx] ?? Globe;
                      return (
                        <div
                          key={mod.label}
                          className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3 flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#168F87]/25 border border-[#168F87]/40 flex items-center justify-center shrink-0">
                            <ModuleIcon className="w-4 h-4 text-[#DDF3EF]" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
                              {mod.label}
                            </p>
                            <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 leading-snug">
                              {mod.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Structural Footer Line */}
                  <div className="relative z-10 mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
                    <span>DigiFlow Solutions</span>
                    <span className="text-[#DDF3EF] font-medium">EN · தமிழ்</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Trust Highlights Strip (Full-Width 4-Column Row Below Split) */}
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {t.trustHighlights.items.map((item, idx) => {
                const Icon = trustIcons[idx] ?? Wrench;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#DDF3EF] text-[#10253D] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#168F87]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-xs sm:text-sm font-bold text-[#10253D] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#738195] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#168F87] tracking-wide mb-1.5">
              {t.homeServices.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#10253D] tracking-tight">
              {t.homeServices.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#738195] leading-relaxed">
              {t.homeServices.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {t.homeServices.cards.map((card, idx) => {
              const Icon = serviceIcons[idx] ?? Globe;
              const num = `0${idx + 1}`;
              return (
                <div
                  key={card.id}
                  className="bg-white border border-slate-200/90 rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#168F87]/50 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-9 h-9 rounded-lg bg-[#DDF3EF] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#168F87]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#738195] tabular-nums">
                        {num}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[#10253D]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#253449] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <Link
                      to={card.anchor}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#168F87] hover:text-[#10253D] transition-colors"
                    >
                      <span>{t.homeServices.learnMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose DigiFlow */}
      <section className="py-10 sm:py-14 lg:py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#168F87] tracking-wide mb-1.5">
              {t.whyChoose.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#10253D] tracking-tight">
              {t.whyChoose.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#738195] leading-relaxed">
              {t.whyChoose.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {t.whyChoose.items.map((item, idx) => {
              const Icon = whyChooseIcons[idx] ?? Layers;
              return (
                <div
                  key={item.title}
                  className="bg-[#F5F7FA] border border-slate-200/80 rounded-xl p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#168F87]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#10253D]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#253449] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#168F87] tracking-wide mb-1.5">
                {t.featuredProjects.eyebrow}
              </p>
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#10253D] tracking-tight">
                {t.featuredProjects.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#738195] leading-relaxed">
                {t.featuredProjects.subtitle}
              </p>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#10253D] hover:text-[#168F87] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.featuredProjects.viewAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. How We Work (4-Step Process) */}
      <section className="py-10 sm:py-14 lg:py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#168F87] tracking-wide mb-1.5">
              {t.process.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#10253D] tracking-tight">
              {t.process.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#738195] leading-relaxed">
              {t.process.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {t.process.steps.map((step) => (
              <div
                key={step.number}
                className="relative bg-[#F5F7FA] border border-slate-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-display text-lg sm:text-xl font-bold text-[#168F87] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#10253D]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#253449] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action */}
      <CtaBanner />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
