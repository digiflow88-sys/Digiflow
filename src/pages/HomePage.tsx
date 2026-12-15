import { useEffect, useState } from 'react';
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
  Mail,
  MessageCircle,
  Code2,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioProjects, type ProjectItem } from '../data/projects';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { CtaBanner } from '../components/CtaBanner';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const { language, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroImgError, setHeroImgError] = useState(false);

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
  const heroSlides = t.hero.visualModules;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  const splitHeadline = () => {
    const text = t.hero.headline;
    const words = text.split(' ');
    if (words.length <= 3) return { lead: text, accent: '' };
    const splitAt = Math.ceil(words.length / 2);
    return {
      lead: words.slice(0, splitAt).join(' '),
      accent: words.slice(splitAt).join(' '),
    };
  };

  const { lead, accent } = splitHeadline();
  const currentSlide = heroSlides[activeSlide] ?? heroSlides[0];

  return (
    <>
      <PageMeta title={t.meta.homeTitle} description={t.meta.homeDescription} />

      {/* 1. Hero Section (Gorain Technology Split Architecture) */}
      <section className="bg-[#ECF0F3] dark:bg-[#212428] py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold text-[#E85D04] dark:text-[#FF7A1A] tracking-wide mb-2.5 sm:mb-3">
                {t.hero.categoryLabel}
              </p>

              <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[2.95rem] font-bold text-[#1E2125] dark:text-white leading-[1.16] tracking-tight max-w-2xl">
                {lead}{' '}
                {accent && (
                  <span className="text-[#E85D04] dark:text-[#FF7A1A]">{accent}</span>
                )}
              </h1>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-[1.0625rem] text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed max-w-xl">
                {t.hero.subheading}
              </p>

              {/* Hero CTAs */}
              <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] rounded-lg shadow-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D245C]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/portfolio"
                  className="df-btn-sculpted inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap"
                >
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </div>

              {/* Hero Meta Row: Connect With Us & Core Stack (Gorain style) */}
              <div className="mt-7 pt-6 border-t border-slate-300/70 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#878E99] mb-2.5">
                    {language === 'ta' ? 'நேரடித் தொடர்பு' : 'Connect With Us'}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      title={siteConfig.whatsappDisplay}
                      className="df-icon-box w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#168F87] hover:text-[#E85D04] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      aria-label={siteConfig.contactEmail}
                      title={siteConfig.contactEmail}
                      className="df-icon-box w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#0D245C] dark:text-[#C4CFDE] hover:text-[#E85D04] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <span className="text-xs font-medium text-[#3C3E41] dark:text-[#C4CFDE] truncate">
                      {siteConfig.contactEmail}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#878E99] mb-2.5">
                    {language === 'ta' ? 'முதன்மைத் தொழில்நுட்பங்கள்' : 'Core Capabilities'}
                  </span>
                  <div className="flex items-center gap-3">
                    <span
                      title="React & TypeScript"
                      className="df-icon-box w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#0D245C] dark:text-[#C4CFDE]"
                    >
                      <Code2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      title="Web Applications"
                      className="df-icon-box w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#168F87]"
                    >
                      <Database className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      title="AI-Assisted Workflows"
                      className="df-icon-box w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#E85D04] dark:text-[#FF7A1A]"
                    >
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Showcase Frame (Gorain .gt-hero-thumb with Rotating Capability Overlay) */}
            <div className="lg:col-span-5">
              <div className="df-card-static rounded-2xl p-3 sm:p-4">
                <div className="relative aspect-[4/3] sm:aspect-[16/12] rounded-xl overflow-hidden bg-[#0D245C]">
                  {!heroImgError ? (
                    <img
                      src="/src/assets/images/hero_digital_architecture_1797062353684.jpg"
                      alt="DigiFlow Solutions workspace and digital architecture"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0D245C] via-[#173B59] to-[#0D245C]" />
                  )}

                  {/* Measured Contrast Scrim + Animated Capability Rotator */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 sm:p-5">
                    <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#FF7A1A] mb-1">
                      {t.hero.visualCaption}
                    </span>
                    <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                      {currentSlide.label}
                    </p>
                    <p className="text-xs text-slate-200 mt-0.5 leading-snug">
                      {currentSlide.detail}
                    </p>

                    <div className="mt-3 flex items-center gap-2" role="tablist" aria-label={t.hero.visualTitle}>
                      {heroSlides.map((slide, idx) => (
                        <button
                          key={slide.label}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeSlide}
                          aria-label={slide.label}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            idx === activeSlide
                              ? 'w-7 bg-[#E85D04]'
                              : 'w-2.5 bg-white/40 hover:bg-white/70'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Trust Highlights Strip */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-slate-300/70 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {t.trustHighlights.items.map((item, idx) => {
              const Icon = trustIcons[idx] ?? Wrench;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="df-icon-box w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#E85D04] dark:text-[#FF7A1A]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xs sm:text-sm font-bold text-[#1E2125] dark:text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#878E99] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Services Overview (Gorain Sculpted Cards) */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-1.5">
              {t.homeServices.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.homeServices.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3C3E41] dark:text-[#878E99] leading-relaxed">
              {t.homeServices.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {t.homeServices.cards.map((card, idx) => {
              const Icon = serviceIcons[idx] ?? Globe;
              const num = `0${idx + 1}`;
              return (
                <div
                  key={card.id}
                  className="df-card group rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="df-icon-box w-10 h-10 rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-[#64748B] dark:text-[#878E99] tabular-nums">
                        {num}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[#1E2125] dark:text-white group-hover:text-[#E85D04] dark:group-hover:text-[#FF7A1A] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-300/60 dark:border-white/10">
                    <Link
                      to={card.anchor}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D245C] dark:text-[#FF7A1A] hover:text-[#E85D04] transition-colors"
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
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-1.5">
              {t.whyChoose.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.whyChoose.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3C3E41] dark:text-[#878E99] leading-relaxed">
              {t.whyChoose.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {t.whyChoose.items.map((item, idx) => {
              const Icon = whyChooseIcons[idx] ?? Layers;
              return (
                <div key={item.title} className="df-card rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="df-icon-box w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#168F87]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#1E2125] dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Projects (Gorain Centered Portfolio Header) */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-1.5">
              {t.featuredProjects.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.featuredProjects.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3C3E41] dark:text-[#878E99] leading-relaxed">
              {t.featuredProjects.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>

          <div className="mt-7 text-center">
            <Link
              to="/portfolio"
              className="df-btn-sculpted inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg"
            >
              <span>{t.featuredProjects.viewAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. How We Work (4-Step Process) */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-1.5">
              {t.process.eyebrow}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.process.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3C3E41] dark:text-[#878E99] leading-relaxed">
              {t.process.subtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {t.process.steps.map((step) => (
              <div
                key={step.number}
                className="df-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-display text-lg sm:text-xl font-bold text-[#E85D04] dark:text-[#FF7A1A] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#1E2125] dark:text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Technologies & Platforms Grid (Matching Gorain Technology Stack Section) */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-1.5">
              {language === 'ta' ? 'தொழில்நுட்பத் தளம்' : 'Technologies & Platforms'}
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.about.techTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#3C3E41] dark:text-[#878E99] leading-relaxed">
              {t.about.techSubtitle}
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {t.about.techItems.map((tech) => (
              <div
                key={tech.name}
                className="df-card rounded-xl p-4 text-center flex flex-col items-center justify-center"
              >
                <span className="font-display text-sm sm:text-base font-bold text-[#0D245C] dark:text-white">
                  {tech.name}
                </span>
                <span className="mt-1 text-[11px] sm:text-xs text-[#64748B] dark:text-[#878E99] leading-snug">
                  {tech.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Call To Action */}
      <CtaBanner />

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
