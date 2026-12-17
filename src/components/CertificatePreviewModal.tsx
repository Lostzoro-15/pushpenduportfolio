import { useEffect, useRef, type ChangeEvent } from 'react';
import {
  Download,
  ExternalLink,
  FileCheck2,
  FileClock,
  ImagePlus,
  Trash2,
  X,
} from 'lucide-react';
import type { CertificateItem } from '../data/portfolioData';
import {
  validateCertificateImageFile,
  type UploadedCertificatePhoto,
} from '../utils/portfolioUtils';

interface CertificatePreviewModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
  onAttachPhoto: (certificateId: string, photo: UploadedCertificatePhoto) => void;
  onRemovePhoto: (certificateId: string) => void;
}

export function CertificatePreviewModal({
  certificate,
  onClose,
  onAttachPhoto,
  onRemovePhoto,
}: CertificatePreviewModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validation = validateCertificateImageFile(file);
    if (!validation.valid) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAttachPhoto(certificate.id, {
          dataUrl: reader.result,
          filename: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D4AF6A]/60 bg-[#FFFFFF] p-6 text-[#171717] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#171717]/12 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              {certificate.issuer} · {certificate.category}
            </p>
            <h3 id="cert-modal-title" className="mt-1.5 font-serif text-2xl font-semibold text-[#171717]">
              {certificate.title}
            </h3>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#171717]/70 tabular-nums">
              {certificate.issueDate && <span>Issued: {certificate.issueDate}</span>}
              {certificate.credentialId && (
                <span>Credential ID: {certificate.credentialId}</span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#171717]/20 text-[#171717] transition-colors hover:border-[#D4AF6A] hover:bg-[#F5F1E8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          tabIndex={-1}
          aria-hidden="true"
          onChange={handlePhotoUpload}
          className="sr-only"
        />

        <div className="mt-6">
          {certificate.imageUrl ? (
            <div className="border border-[#D4AF6A]/60 bg-[#171717] p-3">
              <img
                src={certificate.imageUrl}
                alt={certificate.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[420px] w-auto object-contain"
              />
              {certificate.imageFilename && (
                <p className="mt-2 text-center text-xs text-[#FFFFFF]/70">
                  {certificate.imageFilename}
                </p>
              )}
            </div>
          ) : certificate.isAvailable && certificate.documentUrl ? (
            <div className="border border-[#D4AF6A]/60 bg-[#F5F1E8] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D4AF6A] bg-[#FFFFFF] text-[#A67C37]">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
                    Verified Official PDF Document
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-[#171717]">
                    {certificate.title}
                  </p>
                  <p className="mt-1 text-xs text-[#171717]/70">
                    Document File: {certificate.documentFilename}
                  </p>
                  {certificate.credentialId && (
                    <p className="mt-2 text-xs text-[#171717]/80 tabular-nums">
                      Credential ID: {certificate.credentialId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border border-[#171717]/12 bg-[#F5F1E8] px-6 py-12 text-center">
              <FileClock className="h-10 w-10 text-[#A67C37]" aria-hidden="true" />
              <p className="mt-4 font-serif text-lg font-semibold text-[#171717]">
                Certificate document pending upload
              </p>
              <p className="mt-2 max-w-md text-sm text-[#171717]/75">
                Upload a photo of this certificate below, or verify it via the official link if available.
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#171717]/12 pt-5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4AF6A] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#F5F1E8] cursor-pointer"
          >
            <ImagePlus className="h-3.5 w-3.5 text-[#A67C37]" aria-hidden="true" />
            <span>{certificate.imageUrl ? 'Replace Photo' : 'Upload Photo'}</span>
          </button>

          {certificate.imageUrl && (
            <>
              <button
                type="button"
                onClick={() => onRemovePhoto(certificate.id)}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#171717]/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove Photo</span>
              </button>

              <a
                href={certificate.imageUrl}
                download={certificate.imageFilename || `${certificate.id}.png`}
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Photo</span>
              </a>
            </>
          )}

          {certificate.verificationUrl && (
            <a
              href={certificate.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4AF6A] bg-[#F5F1E8] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:bg-[#D4AF6A]"
            >
              <span>Verify Certificate</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {certificate.documentUrl && (
            <>
              <a
                href={certificate.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#171717]/25 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:border-[#171717]"
              >
                <span>Open PDF</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={certificate.documentUrl}
                download={certificate.documentFilename ?? true}
                target={certificate.documentUrl.startsWith('http') ? '_blank' : undefined}
                rel={certificate.documentUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
