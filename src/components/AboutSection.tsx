import { ArrowDown, BookOpen, Cpu, TrendingUp } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

const PILLAR_ICONS = {
  trending: TrendingUp,
  cpu: Cpu,
  book: BookOpen,
};

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F5F1E8] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
            {PORTFOLIO_PROFILE.aboutLabel}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
            {PORTFOLIO_PROFILE.aboutHeading}
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-[#171717]/80 sm:text-lg">
            {PORTFOLIO_PROFILE.aboutDescription}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PORTFOLIO_PROFILE.aboutPillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconKey];
            return (
              <div
                key={pillar.id}
                className="border border-[#171717]/10 bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#D4AF6A]"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/40 bg-[#F5F1E8] text-[#A67C37]">
                  <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#171717]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <a
            href="#education"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717] bg-[#171717] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-200 hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B0B0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <span>Learn More</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
