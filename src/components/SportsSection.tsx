import { Medal, Shield } from 'lucide-react';
import { KARATE_ACHIEVEMENTS } from '../data/portfolioData';

export function SportsSection() {
  return (
    <section id="sports" className="bg-[#F5F1E8] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
            DISCIPLINE & ATHLETIC RECORD
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
            Sports Achievements — Karate
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-6 right-6 h-[1px] bg-[#D4AF6A]/45"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KARATE_ACHIEVEMENTS.map((item) => (
              <article
                key={item.id}
                className="relative flex flex-col justify-between border border-[#171717]/12 bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#D4AF6A]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF6A]/65 bg-[#F5F1E8] text-[#A67C37]">
                      {item.rankOrResult.includes('Place') ? (
                        <Medal className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                      ) : (
                        <Shield className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                      )}
                    </div>
                    {item.date && (
                      <span className="text-xs font-medium text-[#171717]/65 tabular-nums">
                        {item.date}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-serif text-lg font-semibold leading-snug text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#A67C37]">
                    {item.rankOrResult}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#171717]/10 pt-3">
                  <p className="text-[11px] text-[#171717]/55">
                    Certificate scan pending upload
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
