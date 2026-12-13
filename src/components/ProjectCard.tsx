import { useState } from 'react';
import { ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { type ProjectItem } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { language, t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const content = project[language];

  return (
    <article className="group bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#168F87]/50 hover:shadow-md">
      {/* Visual Preview Container (16:10) */}
      <div className="relative aspect-[16/10] bg-[#F5F7FA] border-b border-slate-200/80 overflow-hidden">
        {!imageError ? (
          <img
            src={project.image}
            alt={`${content.title} — ${content.statusLabel}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#10253D] to-[#173B59] text-white">
            <Layers className="w-7 h-7 text-[#DDF3EF] mb-1.5" aria-hidden="true" />
            <span className="text-sm font-semibold">{content.title}</span>
            <span className="text-xs text-slate-300 mt-0.5">{content.statusLabel}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Clean Unboxed Metadata */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#738195] mb-1.5">
          <span className="text-[#168F87] font-semibold">{content.statusLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{content.categoryLabel}</span>
        </div>

        <h3 className="font-display text-base sm:text-lg font-bold text-[#10253D] leading-snug">
          {content.title}
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm text-[#253449] leading-relaxed">
          {content.shortDescription}
        </p>

        {/* Key Features */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex-1">
          <p className="text-[11px] sm:text-xs font-semibold text-[#738195] mb-1.5">
            {t.portfolioPage.keyFeaturesLabel}
          </p>
          <ul className="space-y-1 text-xs text-[#253449]">
            {content.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="text-[#168F87] font-bold leading-4" aria-hidden="true">
                  —
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#10253D] hover:text-[#168F87] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87] rounded-sm py-1"
          >
            <span>{t.portfolioPage.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>{t.portfolioPage.liveDemo}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
