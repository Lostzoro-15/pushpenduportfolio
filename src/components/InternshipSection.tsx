import { Download, Eye, FileText, Upload } from 'lucide-react';
import { INTERNSHIPS, type InternshipItem } from '../data/portfolioData';

interface InternshipSectionProps {
  onViewDocument: (item: InternshipItem) => void;
}

export function InternshipSection({ onViewDocument }: InternshipSectionProps) {
  return (
    <section id="internships" className="bg-[#FFFFFF] py-20 text-[#171717] sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
            PROFESSIONAL & VIRTUAL TRAINING
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
            Internship Experience
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {INTERNSHIPS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-[#171717]/12 bg-[#F5F1E8] p-7 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#171717]/70">
                  <span className="font-semibold uppercase tracking-[0.16em] text-[#A67C37]">
                    {item.organization}
                  </span>
                  {item.duration && <span className="tabular-nums">{item.duration}</span>}
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#171717]">
                  {item.title}
                </h3>

                {item.institution && (
                  <p className="mt-1 text-sm text-[#171717]/75">{item.institution}</p>
                )}

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#171717]/80">
                  {item.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#A67C37]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {(item.certificateId || item.studentId) && (
                  <div className="mt-6 border-t border-[#171717]/10 pt-4 text-xs text-[#171717]/70 space-y-1 tabular-nums">
                    {item.certificateId && <p>Certificate ID: {item.certificateId}</p>}
                    {item.studentId && <p>Student ID: {item.studentId}</p>}
                    {item.signatories && <p>Signatories: {item.signatories}</p>}
                  </div>
                )}

                <div className="mt-6 border border-[#171717]/12 bg-[#FFFFFF] p-4">
                  {item.isAvailable && item.documentUrl ? (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF6A] bg-[#F5F1E8] text-[#A67C37]">
                          <FileText className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-[#171717]">
                            Official Internship Certificate (PDF)
                          </p>
                          <p className="truncate text-xs text-[#171717]/60">
                            {item.documentFilename}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#A67C37] shrink-0">
                        Verified File
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 text-[#171717]/70">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#171717]/15 bg-[#F5F1E8]">
                        <Upload className="h-4 w-4 text-[#A67C37]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#171717]">
                          Certificate document pending upload
                        </p>
                        <p className="text-xs text-[#171717]/60">{item.documentFilename}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewDocument(item)}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#171717] bg-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Document</span>
                </button>

                {item.isAvailable && item.documentUrl ? (
                  <a
                    href={item.documentUrl}
                    download={item.documentFilename}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4AF6A] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                ) : (
                  <span className="inline-flex min-h-[42px] items-center border border-[#171717]/15 px-4 py-2 text-xs font-medium text-[#171717]/50">
                    Download Unavailable
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
