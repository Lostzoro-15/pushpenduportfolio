import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-[#0B0B0B] py-20 text-[#FFFFFF] border-t border-[#D4AF6A]/15 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
            MY PROJECTS
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FFFFFF] text-balance sm:text-4xl">
            Turning Ideas into Impact
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between border border-[#FFFFFF]/12 bg-[#171717] transition-colors duration-200 hover:border-[#D4AF6A]"
            >
              <div>
                {/* Visual thumbnail header: authentic image if present, or restrained typographic cover */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#FFFFFF]/10 bg-[#0B0B0B]">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-6">
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D4AF6A]">
                        <span className="tabular-nums font-semibold">{project.number}</span>
                        <FolderKanban className="h-4 w-4 opacity-75" aria-hidden="true" />
                      </div>
                      <div className="border-t border-[#FFFFFF]/10 pt-3">
                        <p className="text-xs text-[#FFFFFF]/65">{project.category}</p>
                        {project.isAcademicCoursework && (
                          <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#D4AF6A]/90">
                            Academic Coursework
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#FFFFFF]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FFFFFF]/75 line-clamp-3">
                    {project.summary}
                  </p>

                  <p className="mt-5 text-xs text-[#FFFFFF]/60">
                    {project.tags.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#FFFFFF]/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex min-h-[40px] w-full items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D4AF6A] transition-colors hover:text-[#FFFFFF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
