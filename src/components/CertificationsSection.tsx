import { useRef, useState, type ChangeEvent } from 'react';
import {
  Award,
  Code2,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileClock,
  ImagePlus,
  Search,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CERTIFICATE_FILTER_CATEGORIES,
  CERTIFICATE_TOP_CATEGORIES,
  type CertificateItem,
} from '../data/portfolioData';
import {
  filterCertificates,
  validateCertificateImageFile,
  type UploadedCertificatePhoto,
} from '../utils/portfolioUtils';
import { CertificateUploadModal } from './CertificateUploadModal';

interface CertificationsSectionProps {
  certificates: CertificateItem[];
  onPreviewCertificate: (cert: CertificateItem) => void;
  onAttachPhoto: (certificateId: string, photo: UploadedCertificatePhoto) => void;
  onRemovePhoto: (certificateId: string) => void;
  onAddNewCertificate: (certificate: CertificateItem) => void;
  uploadNotice: string | null;
}

const TOP_CATEGORY_ICONS = {
  code: Code2,
  award: Award,
  shield: Shield,
  compass: Compass,
};

export function CertificationsSection({
  certificates,
  onPreviewCertificate,
  onAttachPhoto,
  onRemovePhoto,
  onAddNewCertificate,
  uploadNotice,
}: CertificationsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);
  const cardUploadTargetRef = useRef<string | null>(null);
  const cardFileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredCertificates = filterCertificates(
    certificates,
    searchQuery,
    selectedCategory
  );

  const triggerCardUpload = (certificateId: string) => {
    cardUploadTargetRef.current = certificateId;
    if (cardFileInputRef.current) {
      cardFileInputRef.current.value = '';
      cardFileInputRef.current.click();
    }
  };

  const handleCardFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = cardUploadTargetRef.current;
    if (!file || !targetId) return;

    const validation = validateCertificateImageFile(file);
    if (!validation.valid) {
      setCardError(validation.error ?? 'Invalid image file.');
      return;
    }

    setCardError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAttachPhoto(targetId, {
          dataUrl: reader.result,
          filename: file.name,
        });
      }
    };
    reader.onerror = () => {
      setCardError('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="certifications"
      className="bg-[#F5F1E8] py-20 text-[#171717] border-t border-[#171717]/10 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
              PROFESSIONAL CERTIFICATIONS
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
              Building Skills for What&apos;s Next
            </h2>
            <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717] bg-[#171717] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B0B0B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Upload Certificate Photo</span>
          </button>
        </div>

        {/* Hidden shared file input for 1-click card photo uploads */}
        <input
          ref={cardFileInputRef}
          type="file"
          accept="image/*"
          tabIndex={-1}
          aria-hidden="true"
          onChange={handleCardFileChange}
          className="sr-only"
        />

        {(cardError || uploadNotice) && (
          <div
            role="status"
            className={`mt-6 border px-4 py-3 text-xs font-medium ${
              cardError
                ? 'border-[#991B1B]/40 bg-[#FFFFFF] text-[#991B1B]'
                : 'border-[#D4AF6A] bg-[#FFFFFF] text-[#171717]'
            }`}
          >
            {cardError || uploadNotice}
          </div>
        )}

        {/* Top 4 Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATE_TOP_CATEGORIES.map((cat) => {
            const Icon = TOP_CATEGORY_ICONS[cat.iconKey];
            const isSelected = selectedCategory === cat.filterCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) =>
                    prev === cat.filterCategory ? 'All' : cat.filterCategory
                  )
                }
                aria-pressed={isSelected}
                className={`flex flex-col items-start border p-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                  isSelected
                    ? 'border-[#D4AF6A] bg-[#171717] text-[#FFFFFF]'
                    : 'border-[#171717]/12 bg-[#FFFFFF] text-[#171717] hover:border-[#D4AF6A]'
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center border ${
                    isSelected
                      ? 'border-[#D4AF6A] bg-[#0B0B0B] text-[#D4AF6A]'
                      : 'border-[#D4AF6A]/45 bg-[#F5F1E8] text-[#A67C37]'
                  }`}
                >
                  <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold leading-snug">
                  {cat.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isSelected ? 'text-[#FFFFFF]/75' : 'text-[#171717]/70'
                  }`}
                >
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-10 border border-[#171717]/12 bg-[#FFFFFF] p-5 sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="certificate-search" className="sr-only">
                Search certificates by name, issuer, or credential ID
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A67C37]"
                aria-hidden="true"
              />
              <input
                id="certificate-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search certificates by title, issuer, or ID..."
                className="min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 py-2 pr-4 pl-10 text-sm text-[#171717] placeholder:text-[#171717]/45 focus:border-[#D4AF6A] focus:outline-none"
              />
            </div>

            <p className="text-xs font-medium text-[#171717]/70 tabular-nums">
              Showing {filteredCertificates.length} of {certificates.length} credentials
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certificates by category"
            className="mt-4 flex flex-wrap gap-2 border-t border-[#171717]/10 pt-4"
          >
            {CERTIFICATE_FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[34px] border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                    active
                      ? 'border-[#171717] bg-[#171717] text-[#D4AF6A]'
                      : 'border-[#171717]/15 bg-[#F5F1E8]/60 text-[#171717]/80 hover:border-[#D4AF6A] hover:text-[#171717]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certificate Gallery */}
        {filteredCertificates.length === 0 ? (
          <div className="mt-8 border border-[#171717]/12 bg-[#FFFFFF] p-10 text-center">
            <p className="font-serif text-lg font-medium text-[#171717]">
              No matching certificates found
            </p>
            <p className="mt-1 text-sm text-[#171717]/65">
              Clear your search or select &ldquo;All&rdquo; categories to view all credentials.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center border border-[#171717] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] hover:bg-[#171717] hover:text-[#FFFFFF] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between border border-[#171717]/12 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#D4AF6A]"
              >
                <div>
                  {/* Certificate Preview Box */}
                  <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-[#171717]/10 bg-[#171717] text-center text-[#FFFFFF]">
                    {cert.imageUrl ? (
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain bg-[#171717] p-2"
                      />
                    ) : cert.isAvailable && cert.documentUrl ? (
                      <div className="p-6 flex flex-col items-center">
                        <FileCheck2
                          className="h-8 w-8 text-[#D4AF6A]"
                          aria-hidden="true"
                        />
                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                          Original PDF Available
                        </p>
                        <p className="mt-1 max-w-[220px] truncate text-[11px] text-[#FFFFFF]/65">
                          {cert.documentFilename}
                        </p>
                      </div>
                    ) : (
                      <div className="p-6 flex flex-col items-center">
                        <FileClock
                          className="h-7 w-7 text-[#D4AF6A]/75"
                          aria-hidden="true"
                        />
                        <p className="mt-3 text-xs font-medium tracking-wide text-[#FFFFFF]/80">
                          Certificate document pending upload
                        </p>
                        {cert.verificationUrl && (
                          <p className="mt-1 text-[11px] text-[#D4AF6A]">
                            External verification link active
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A67C37] font-semibold">
                      <span>{cert.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#171717]/65 font-medium">{cert.category}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#171717]">
                      {cert.title}
                    </h3>

                    <div className="mt-3 space-y-1 text-xs text-[#171717]/70 tabular-nums">
                      {cert.issueDate && <p>Issued: {cert.issueDate}</p>}
                      {cert.credentialId && (
                        <p className="truncate" title={cert.credentialId}>
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[#171717]/10 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onPreviewCertificate(cert)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#171717] bg-[#171717] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:border-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerCardUpload(cert.id)}
                    aria-label={`${cert.imageUrl ? 'Change photo for' : 'Upload photo for'} ${cert.title}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D4AF6A] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#F5F1E8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                  >
                    <ImagePlus className="h-3.5 w-3.5 text-[#A67C37]" aria-hidden="true" />
                    <span>{cert.imageUrl ? 'Change Photo' : 'Upload Photo'}</span>
                  </button>

                  {cert.imageUrl && (
                    <button
                      type="button"
                      onClick={() => onRemovePhoto(cert.id)}
                      aria-label={`Remove uploaded photo for ${cert.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1 border border-[#171717]/20 px-2.5 py-1.5 text-xs font-medium text-[#171717]/75 transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D4AF6A] bg-[#F5F1E8] px-3 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#D4AF6A]"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  {cert.documentUrl && (
                    <a
                      href={cert.documentUrl}
                      download={cert.documentFilename ?? true}
                      target={cert.documentUrl.startsWith('http') ? '_blank' : undefined}
                      rel={cert.documentUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#171717]/20 px-3 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:border-[#171717]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <CertificateUploadModal
        open={uploadModalOpen}
        certificates={certificates}
        onClose={() => setUploadModalOpen(false)}
        onAttachPhotoToExisting={onAttachPhoto}
        onAddNewCertificate={onAddNewCertificate}
      />
    </section>
  );
}
