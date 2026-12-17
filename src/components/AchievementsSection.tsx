import { Award } from 'lucide-react';
import { ACADEMIC_ACHIEVEMENTS } from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-[#0B0B0B] py-20 text-[#FFFFFF] border-t border-[#D4AF6A]/15 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
            ACADEMIC & TECHNICAL RECORDS
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FFFFFF] text-balance sm:text-4xl">
            Academic & Technical Achievements
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACADEMIC_ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="flex items-start gap-5 border border-[#FFFFFF]/12 bg-[#171717] p-7 transition-colors duration-200 hover:border-[#D4AF6A]/65"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF6A]/45 bg-[#0B0B0B] text-[#D4AF6A]">
                <Award className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                  {item.type} · {item.organization}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FFFFFF]/75">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
