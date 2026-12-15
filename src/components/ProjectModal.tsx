import { useEffect, useState } from 'react';
import { X, Check, ExternalLink, Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { type ProjectItem } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language, t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;
  const content = project[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#ECF0F3] dark:bg-[#212428] rounded-2xl border border-slate-300/70 dark:border-white/10 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-300/60 dark:border-white/10">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="text-[#E85D04] dark:text-[#FF7A1A] font-semibold">
              {content.statusLabel}
            </span>
            <span className="text-[#64748B]" aria-hidden="true">·</span>
            <span className="text-[#3C3E41] dark:text-[#878E99]">{content.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.portfolioPage.closeModal}
            className="df-icon-box inline-flex items-center justify-center w-9 h-9 rounded-full text-[#3C3E41] dark:text-[#C4CFDE] hover:text-[#E85D04] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[78vh] overflow-y-auto p-6 space-y-6">
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-200 dark:bg-[#181A1D]">
            {!imageError ? (
              <img
                src={project.image}
                alt={content.title}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#0D245C] text-white p-6">
                <Layers className="w-10 h-10 text-[#FF7A1A] mb-2" aria-hidden="true" />
                <span className="font-semibold">{content.title}</span>
              </div>
            )}
          </div>

          <div>
            <h2 id="project-modal-title" className="font-display text-2xl font-bold text-[#1E2125] dark:text-white">
              {content.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
              {content.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-300/60 dark:border-white/10">
            <div>
              <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#878E99] mb-3">
                {t.portfolioPage.keyFeaturesLabel}
              </h3>
              <ul className="space-y-2 text-sm text-[#3C3E41] dark:text-[#C4CFDE]">
                {content.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#878E99] mb-1">
                  {t.portfolioPage.targetLabel}
                </h3>
                <p className="text-sm font-medium text-[#1E2125] dark:text-white">
                  {content.targetAudience}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#64748B] dark:text-[#878E99] mb-1.5">
                  {t.portfolioPage.stackLabel}
                </h3>
                <p className="text-sm text-[#3C3E41] dark:text-[#C4CFDE]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              {!project.liveDemoUrl && (
                <p className="text-xs text-[#64748B] dark:text-[#878E99] leading-relaxed pt-2 border-t border-slate-300/60 dark:border-white/10">
                  {t.portfolioPage.demoUnavailableNote}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-white/50 dark:bg-black/20 border-t border-slate-300/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors"
            >
              <span>{t.portfolioPage.liveDemo}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs font-medium text-[#64748B] dark:text-[#878E99]">
              {content.statusLabel}
            </span>
          )}

          <Link
            to={`/contact?service=${encodeURIComponent(content.title)}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] rounded-lg transition-colors"
          >
            <span>{t.portfolioPage.requestSimilar}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
