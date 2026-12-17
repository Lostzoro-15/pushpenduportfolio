import { Camera, Gamepad2, Mountain, Trophy } from 'lucide-react';
import { PERSONAL_INTERESTS } from '../data/portfolioData';

const INTEREST_ICONS = {
  trophy: Trophy,
  gamepad: Gamepad2,
  mountain: Mountain,
  camera: Camera,
};

export function InterestsSection() {
  return (
    <section id="interests" className="bg-[#FFFFFF] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
            LIFE OUTSIDE ANALYTICS
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
            Hobbies & Personal Interests
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PERSONAL_INTERESTS.map((interest) => {
            const Icon = INTEREST_ICONS[interest.iconKey];
            return (
              <div
                key={interest.id}
                className="border border-[#171717]/12 bg-[#F5F1E8] p-6 transition-colors duration-200 hover:border-[#D4AF6A]"
              >
                <div className="flex items-center gap-3 border-b border-[#171717]/10 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF6A]/45 bg-[#FFFFFF] text-[#A67C37]">
                    <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#171717]">
                    {interest.title}
                  </h3>
                </div>

                <ul className="mt-4 space-y-2 text-sm font-medium text-[#171717]/80">
                  {interest.items.map((entry) => (
                    <li key={entry} className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#A67C37]" />
                      <span>{entry}</span>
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
