import { BookMarked, ExternalLink, FileText } from 'lucide-react';
import { RESEARCH_PUBLICATIONS } from '../data/portfolioData';

export function ResearchSection() {
  return (
    <section id="research" className="bg-[#FFFFFF] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
            SCHOLARLY WORK
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
            Research & Publications
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {RESEARCH_PUBLICATIONS.map((pub) => (
            <article
              key={pub.id}
              className="flex flex-col justify-between border border-[#171717]/12 bg-[#F5F1E8] p-7 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
                    {pub.number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717]/75">
                    <BookMarked className="h-3.5 w-3.5 text-[#A67C37]" aria-hidden="true" />
                    <span>{pub.publisher}</span>
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#171717] sm:text-2xl">
                  {pub.title}
                </h3>

                {pub.doi && (
                  <p className="mt-3 text-xs font-medium tracking-wide text-[#171717]/75 tabular-nums">
                    DOI: {pub.doi}
                  </p>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#171717]/80">
                  {pub.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#171717]/10 pt-5">
                {pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B]"
                  >
                    <span>Read Publication</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs text-[#171717]/65">
                    <FileText className="h-4 w-4 text-[#A67C37]" aria-hidden="true" />
                    <span>
                      Supporting document ({pub.documentFilename ?? 'PDF'}) pending upload
                    </span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
