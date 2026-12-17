import { useEffect } from 'react';
import { Download, ExternalLink, FileCheck2, FileClock, X } from 'lucide-react';
import type { InternshipItem } from '../data/portfolioData';

interface DocumentPreviewModalProps {
  internship: InternshipItem | null;
  onClose: () => void;
}

export function DocumentPreviewModal({
  internship,
  onClose,
}: DocumentPreviewModalProps) {
  useEffect(() => {
    if (!internship) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [internship, onClose]);

  if (!internship) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="intern-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D4AF6A] bg-[#FFFFFF] p-6 text-[#171717] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#171717]/12 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              {internship.organization}
            </p>
            <h3 id="intern-modal-title" className="mt-1.5 font-serif text-2xl font-semibold text-[#171717]">
              {internship.title}
            </h3>
            {internship.duration && (
              <p className="mt-1 text-xs text-[#171717]/70 tabular-nums">{internship.duration}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close internship document preview"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#171717]/20 text-[#171717] transition-colors hover:border-[#D4AF6A] hover:bg-[#F5F1E8] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          {internship.isAvailable && internship.documentUrl ? (
            <div className="border border-[#D4AF6A]/60 bg-[#F5F1E8] p-6 sm:p-8">
              <div className="flex items-start gap-4 border-b border-[#171717]/10 pb-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D4AF6A] bg-[#FFFFFF] text-[#A67C37]">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
                    Verified Official Certificate (PDF)
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-[#171717]">
                    {internship.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#171717]/70">
                    File: {internship.documentFilename}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                {internship.institution && (
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[#A67C37]">
                      Institution
                    </dt>
                    <dd className="mt-1 text-sm text-[#171717]">{internship.institution}</dd>
                  </div>
                )}
                {internship.duration && (
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[#A67C37]">
                      Duration
                    </dt>
                    <dd className="mt-1 text-sm text-[#171717] tabular-nums">
                      {internship.duration}
                    </dd>
                  </div>
                )}
                {internship.certificateId && (
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[#A67C37]">
                      Certificate ID
                    </dt>
                    <dd className="mt-1 text-sm text-[#171717] break-all tabular-nums">
                      {internship.certificateId}
                    </dd>
                  </div>
                )}
                {internship.studentId && (
                  <div>
                    <dt className="font-semibold uppercase tracking-wider text-[#A67C37]">
                      Student ID
                    </dt>
                    <dd className="mt-1 text-sm text-[#171717] tabular-nums">
                      {internship.studentId}
                    </dd>
                  </div>
                )}
              </dl>

              {internship.signatories && (
                <p className="mt-5 border-t border-[#171717]/10 pt-4 text-xs text-[#171717]/75">
                  <strong className="text-[#171717]">Signatories:</strong> {internship.signatories}
                </p>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border border-[#171717]/12 bg-[#F5F1E8] px-6 py-12 text-center">
              <FileClock className="h-10 w-10 text-[#A67C37]" aria-hidden="true" />
              <p className="mt-4 font-serif text-lg font-semibold text-[#171717]">
                Internship document pending upload
              </p>
              <p className="mt-2 max-w-md text-sm text-[#171717]/75">
                File reference ({internship.documentFilename}) was not found in the local asset bundle.
              </p>
            </div>
          )}
        </div>

        {internship.isAvailable && internship.documentUrl && (
          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#171717]/12 pt-5">
            <a
              href={internship.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4AF6A] bg-[#F5F1E8] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#D4AF6A]"
            >
              <span>Open PDF in New Tab</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={internship.documentUrl}
              download={internship.documentFilename}
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
