import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Download,
  ExternalLink,
  FileCheck2,
  FileUp,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  INTERNSHIPS,
  PORTFOLIO_PROFILE,
  RESEARCH_PUBLICATIONS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import {
  validateCvFile,
  type UploadedCvDocument,
} from '../utils/portfolioUtils';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  uploadedCv?: UploadedCvDocument | null;
  onAttachCv?: (file: File) => void;
  onRemoveCv?: () => void;
  cvNotice?: string | null;
}

export function CvModal({
  open,
  onClose,
  uploadedCv = null,
  onAttachCv,
  onRemoveCv,
  cvNotice,
}: CvModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const triggerUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateCvFile(file);
    if (!validation.valid) {
      setUploadError(validation.error ?? 'Invalid CV file.');
      return;
    }

    setUploadError(null);
    onAttachCv?.(file);
  };

  const isImageCv =
    Boolean(uploadedCv) &&
    (uploadedCv?.mimeType.startsWith('image/') ||
      /\.(png|jpe?g|webp)$/i.test(uploadedCv?.filename ?? ''));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#D4AF6A] bg-[#FFFFFF] p-6 text-[#171717] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#171717]/12 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C37]">
              Curriculum Vitae Summary
            </p>
            <h3 id="cv-modal-title" className="mt-1 font-serif text-2xl font-semibold text-[#171717]">
              {PORTFOLIO_PROFILE.fullName}
            </h3>
            <p className="mt-1 text-xs text-[#171717]/70">
              {PORTFOLIO_PROFILE.roleTagline} · {PORTFOLIO_PROFILE.contact.email}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#171717]/20 text-[#171717] transition-colors hover:border-[#D4AF6A] hover:bg-[#F5F1E8] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/*"
          tabIndex={-1}
          aria-hidden="true"
          onChange={handleFileChange}
          className="sr-only"
        />

        <div className="mt-6 space-y-6 text-sm">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              Education
            </h4>
            <ul className="mt-2.5 space-y-2 border-t border-[#171717]/10 pt-2.5">
              {EDUCATION_TIMELINE.map((edu) => (
                <li key={edu.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong className="font-semibold">{edu.degree}</strong> — {edu.institution}
                    {edu.school ? `, ${edu.school}` : ''}
                  </span>
                  <span className="text-xs text-[#171717]/70 tabular-nums">
                    {[edu.period, edu.score].filter(Boolean).join(' · ')}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              Verified Internship Document
            </h4>
            <div className="mt-2.5 border-t border-[#171717]/10 pt-2.5">
              {INTERNSHIPS.filter((i) => i.isAvailable).map((intern) => (
                <div key={intern.id}>
                  <p className="font-semibold">
                    {intern.title} — {intern.organization} ({intern.duration})
                  </p>
                  <p className="mt-1 text-xs text-[#171717]/75 tabular-nums">
                    Certificate ID: {intern.certificateId} · Student ID: {intern.studentId}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              Published Research
            </h4>
            <div className="mt-2.5 border-t border-[#171717]/10 pt-2.5">
              <p className="font-semibold">{RESEARCH_PUBLICATIONS[0].title}</p>
              <p className="mt-1 text-xs text-[#171717]/75 tabular-nums">
                {RESEARCH_PUBLICATIONS[0].publisher} · DOI: {RESEARCH_PUBLICATIONS[0].doi}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              Core Skills
            </h4>
            <div className="mt-2.5 space-y-1.5 border-t border-[#171717]/10 pt-2.5 text-xs text-[#171717]/80">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <strong className="text-[#171717]">{cat.title}:</strong> {cat.items.join(', ')}
                </p>
              ))}
            </div>
          </div>

          {/* Standalone CV Upload / Preview Card */}
          <div className="border border-[#D4AF6A]/65 bg-[#F5F1E8] p-4 sm:p-5">
            {uploadedCv ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF6A] bg-[#FFFFFF] text-[#A67C37]">
                      <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
                        Uploaded CV Document
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#171717] break-all">
                        {uploadedCv.filename}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={uploadedCv.objectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#171717]/25 bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717]"
                    >
                      <span>Open CV</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={triggerUpload}
                      aria-label="Replace uploaded CV file"
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#D4AF6A] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#D4AF6A] cursor-pointer"
                    >
                      <FileUp className="h-3.5 w-3.5 text-[#A67C37]" aria-hidden="true" />
                      <span>Replace CV</span>
                    </button>

                    {onRemoveCv && (
                      <button
                        type="button"
                        onClick={() => {
                          setUploadError(null);
                          onRemoveCv();
                        }}
                        aria-label="Remove uploaded CV file"
                        className="inline-flex min-h-[36px] items-center gap-1 border border-[#171717]/20 bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#171717]/75 transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>

                {isImageCv && (
                  <div className="border border-[#171717]/12 bg-[#171717] p-2">
                    <img
                      src={uploadedCv.objectUrl}
                      alt={`Uploaded CV: ${uploadedCv.filename}`}
                      className="mx-auto max-h-[300px] w-auto object-contain"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-[#171717]/80">
                  <p className="font-semibold uppercase tracking-[0.16em] text-[#A67C37]">
                    Official CV / Resume File
                  </p>
                  <p className="mt-1">
                    Upload your standalone CV (PDF, DOC/DOCX, or image) to attach it directly for visitors to view and download.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={triggerUpload}
                  aria-label="Upload CV file"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border border-[#171717] bg-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer"
                >
                  <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload CV</span>
                </button>
              </div>
            )}

            {(uploadError || cvNotice) && (
              <p
                role="status"
                className={`mt-3 border px-3 py-2 text-xs font-medium ${
                  uploadError
                    ? 'border-[#991B1B]/40 bg-[#FFFFFF] text-[#991B1B]'
                    : 'border-[#D4AF6A] bg-[#FFFFFF] text-[#171717]'
                }`}
              >
                {uploadError || cvNotice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#171717]/12 pt-5">
          {uploadedCv && (
            <a
              href={uploadedCv.objectUrl}
              download={uploadedCv.filename}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#171717] bg-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B0B0B]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Uploaded CV</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save CV as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
