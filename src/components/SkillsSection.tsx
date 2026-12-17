import { Briefcase, Code2, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const SKILL_ICONS = {
  code: Code2,
  briefcase: Briefcase,
  users: Users,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#F5F1E8] py-20 text-[#171717] border-t border-[#171717]/8 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
            CAPABILITIES
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
            Core Competencies & Skills
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = SKILL_ICONS[category.iconKey];
            return (
              <div
                key={category.id}
                className="border border-[#171717]/12 bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#D4AF6A]"
              >
                <div className="flex items-center gap-3.5 border-b border-[#171717]/10 pb-5">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF6A]/45 bg-[#F5F1E8] text-[#A67C37]">
                    <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#171717]">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 divide-y divide-[#171717]/8">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-2.5 text-sm font-medium text-[#171717]/85"
                    >
                      <span>{skill}</span>
                      <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#D4AF6A]" />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
