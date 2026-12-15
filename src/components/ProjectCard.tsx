import { useState } from 'react';
import { ExternalLink, ArrowUpRight, ArrowRight, Layers } from 'lucide-react';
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
    <article className="df-card group rounded-2xl p-4 sm:p-5 flex flex-col">
      {/* Visual Preview Container (16:10) */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${t.portfolioPage.viewDetails}: ${content.title}`}
        className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-200 dark:bg-[#181A1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
      >
        {!imageError ? (
          <img
            src={project.image}
            alt={`${content.title} — ${content.statusLabel}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#0D245C] to-[#173B59] text-white">
            <Layers className="w-7 h-7 text-[#FF7A1A] mb-1.5" aria-hidden="true" />
            <span className="text-sm font-semibold">{content.title}</span>
            <span className="text-xs text-slate-300 mt-0.5">{content.statusLabel}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="pt-4 flex flex-col flex-1">
        {/* Clean Unboxed Category Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium mb-1.5">
          <span className="text-[#E85D04] dark:text-[#FF7A1A] font-semibold">
            {content.categoryLabel}
          </span>
          <span className="text-[#64748B] dark:text-[#878E99]">{content.statusLabel}</span>
        </div>

        <h3 className="font-display text-base sm:text-lg font-bold text-[#1E2125] dark:text-white leading-snug group-hover:text-[#E85D04] dark:group-hover:text-[#FF7A1A] transition-colors flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left focus-visible:outline-none"
          >
            {content.title}
          </button>
          <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#E85D04] dark:text-[#FF7A1A]" aria-hidden="true" />
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
          {content.shortDescription}
        </p>

        {/* Key Features */}
        <div className="mt-3 pt-3 border-t border-slate-300/60 dark:border-white/10 flex-1">
          <p className="text-[11px] sm:text-xs font-semibold text-[#64748B] dark:text-[#878E99] mb-1.5">
            {t.portfolioPage.keyFeaturesLabel}
          </p>
          <ul className="space-y-1 text-xs text-[#3C3E41] dark:text-[#C4CFDE]">
            {content.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="text-[#E85D04] dark:text-[#FF7A1A] font-bold leading-4" aria-hidden="true">
                  —
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-slate-300/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D245C] dark:text-white hover:text-[#E85D04] dark:hover:text-[#FF7A1A] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-sm py-1"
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
