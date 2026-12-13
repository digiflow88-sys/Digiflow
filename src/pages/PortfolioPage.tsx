import { useState } from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioProjects, type ProjectCategory, type ProjectItem } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { CtaBanner } from '../components/CtaBanner';
import { PageMeta } from '../components/PageMeta';

type FilterValue = 'all' | ProjectCategory;

export function PortfolioPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filterTabs: { value: FilterValue; label: string }[] = [
    { value: 'all', label: t.portfolioPage.filters.all },
    { value: 'websites', label: t.portfolioPage.filters.websites },
    { value: 'webapps', label: t.portfolioPage.filters.webapps },
    { value: 'management', label: t.portfolioPage.filters.management },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeFilter);

  return (
    <>
      <PageMeta title={t.meta.portfolioTitle} description={t.portfolioPage.subtitle} />

      {/* Page Header & Filter Bar */}
      <section className="bg-white border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#168F87] tracking-wide mb-2.5">
              {t.portfolioPage.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10253D] tracking-tight">
              {t.portfolioPage.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#253449] leading-relaxed">
              {t.portfolioPage.subtitle}
            </p>
          </div>

          {/* Concept / Demo Transparency Notice */}
          <div className="mt-6 flex items-start gap-3 bg-[#F5F7FA] border border-slate-200 rounded-xl p-4 max-w-3xl">
            <Info className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-[#253449] leading-relaxed">
              {t.portfolioPage.conceptNotice}
            </p>
          </div>

          {/* Category Filter Controls */}
          <div className="mt-8">
            <div
              role="tablist"
              aria-label="Project categories"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F7FA] border border-slate-200 rounded-xl"
            >
              {filterTabs.map((tab) => {
                const active = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.value)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87] ${
                      active
                        ? 'bg-[#10253D] text-white shadow-xs'
                        : 'text-[#253449] hover:text-[#10253D] hover:bg-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-10 sm:py-14 lg:py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
