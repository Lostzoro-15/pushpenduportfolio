import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export function EducationTimeline() {
  return (
    <section
      id="education"
      className="bg-[#0B0B0B] py-20 text-[#FFFFFF] border-t border-[#D4AF6A]/15 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
            ACADEMIC FOUNDATION
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FFFFFF] text-balance sm:text-4xl">
            Education Timeline
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="relative mt-12 border-t border-[#FFFFFF]/12 pt-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_TIMELINE.map((edu, index) => (
              <article
                key={edu.id}
                className="relative border border-[#FFFFFF]/12 bg-[#171717] p-7 transition-colors duration-200 hover:border-[#D4AF6A]/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF6A]/45 bg-[#0B0B0B] text-[#D4AF6A]">
                      <GraduationCap className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  {edu.period && (
                    <span className="text-xs font-medium tracking-wider text-[#FFFFFF]/70 tabular-nums">
                      {edu.period}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-[#FFFFFF]">
                  {edu.degree}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#D4AF6A]">{edu.institution}</p>

                {edu.school && (
                  <p className="mt-1 text-sm text-[#FFFFFF]/75">{edu.school}</p>
                )}

                {edu.score && (
                  <p className="mt-4 border-t border-[#FFFFFF]/10 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF]/85 tabular-nums">
                    {edu.score}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
