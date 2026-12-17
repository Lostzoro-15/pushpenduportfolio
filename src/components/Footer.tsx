import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D4AF6A]/20 bg-[#0B0B0B] py-12 text-[#FFFFFF]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row lg:px-12">
        <div className="flex items-center gap-4">
          <span className="font-serif text-2xl font-semibold tracking-wider text-[#D4AF6A]">
            {PORTFOLIO_PROFILE.monogram}
          </span>
          <span className="h-5 w-[1px] bg-[#FFFFFF]/20" aria-hidden="true" />
          <span className="font-serif text-base font-medium text-[#FFFFFF]">
            {PORTFOLIO_PROFILE.fullName}
          </span>
        </div>

        <p className="text-center text-xs tracking-wide text-[#FFFFFF]/70">
          {PORTFOLIO_PROFILE.roleTagline}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={PORTFOLIO_PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
            aria-label="Send Email"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#FFFFFF]/15 text-[#FFFFFF]/80 transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#FFFFFF]/10 px-5 pt-6 text-center text-xs text-[#FFFFFF]/55 sm:px-8 lg:px-12">
        © {year} {PORTFOLIO_PROFILE.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
