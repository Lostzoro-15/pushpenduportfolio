import { useEffect } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D4AF6A]/60 bg-[#171717] p-6 text-[#FFFFFF] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#FFFFFF]/12 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF6A]">
              {project.number} · {project.category}
            </p>
            <h3 id="project-modal-title" className="mt-2 font-serif text-2xl font-semibold text-[#FFFFFF]">
              {project.title}
            </h3>
            {project.isAcademicCoursework && (
              <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-[#D4AF6A]">
                Academic Coursework (Distinct from Professional Industry Experience)
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#FFFFFF]/20 text-[#FFFFFF] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          <p className="text-sm leading-relaxed text-[#FFFFFF]/85 sm:text-base">
            {project.summary}
          </p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Scope & Key Components
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#FFFFFF]/80">
              {project.highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D4AF6A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.products && project.products.length > 0 && (
            <div className="border-t border-[#FFFFFF]/12 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                Products & Merchandise Line
              </h4>
              <p className="mt-2 text-sm text-[#FFFFFF]/85">
                {project.products.join(' · ')}
              </p>
            </div>
          )}

          <div className="border-t border-[#FFFFFF]/12 pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Focus Areas
            </h4>
            <p className="mt-2 text-sm text-[#FFFFFF]/75">{project.tags.join(' · ')}</p>
          </div>

          {project.documentFilename && !project.documentUrl && (
            <div className="flex items-center gap-3 border border-[#FFFFFF]/12 bg-[#0B0B0B] p-4 text-xs text-[#FFFFFF]/75">
              <FileText className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
              <span>Supporting research document ({project.documentFilename}) pending upload.</span>
            </div>
          )}

          {project.externalUrl && (
            <div className="pt-2">
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#D4AF6A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] transition-colors hover:bg-[#A67C37] hover:text-[#FFFFFF]"
              >
                <span>{project.externalLabel ?? 'Open External Link'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
