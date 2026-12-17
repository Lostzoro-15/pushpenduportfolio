import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';
import {
  CERTIFICATE_FILTER_CATEGORIES,
  type CertificateItem,
} from '../data/portfolioData';
import {
  validateCertificateImageFile,
  validateNewCertificateInput,
  type UploadedCertificatePhoto,
} from '../utils/portfolioUtils';

interface CertificateUploadModalProps {
  open: boolean;
  certificates: CertificateItem[];
  onClose: () => void;
  onAttachPhotoToExisting: (
    certificateId: string,
    photo: UploadedCertificatePhoto
  ) => void;
  onAddNewCertificate: (certificate: CertificateItem) => void;
}

const UPLOADABLE_CATEGORIES = CERTIFICATE_FILTER_CATEGORIES.filter(
  (c) => c !== 'All'
);

export function CertificateUploadModal({
  open,
  certificates,
  onClose,
  onAttachPhotoToExisting,
  onAddNewCertificate,
}: CertificateUploadModalProps) {
  const [mode, setMode] = useState<'existing' | 'new'>('existing');
  const [selectedCertId, setSelectedCertId] = useState<string>(
    certificates[1]?.id ?? certificates[0]?.id ?? ''
  );
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [category, setCategory] = useState(UPLOADABLE_CATEGORIES[0] ?? 'Programming');
  const [issueDate, setIssueDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [verificationUrl, setVerificationUrl] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoFilename, setPhotoFilename] = useState<string>('');
  const [fileError, setFileError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && !selectedCertId && certificates.length > 0) {
      setSelectedCertId(certificates[0].id);
    }
  }, [open, selectedCertId, certificates]);

  if (!open) return null;

  const resetForm = () => {
    setTitle('');
    setIssuer('');
    setCategory(UPLOADABLE_CATEGORIES[0] ?? 'Programming');
    setIssueDate('');
    setCredentialId('');
    setVerificationUrl('');
    setPhotoDataUrl(null);
    setPhotoFilename('');
    setFileError(null);
    setFormErrors({});
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateCertificateImageFile(file);
    if (!validation.valid) {
      setFileError(validation.error ?? 'Invalid image file.');
      return;
    }

    setFileError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
        setPhotoFilename(file.name);
        setFormErrors((prev) => {
          const next = { ...prev };
          delete next.photoDataUrl;
          return next;
        });
      }
    };
    reader.onerror = () => {
      setFileError('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (mode === 'existing') {
      const nextErrors: Record<string, string> = {};
      if (!selectedCertId) {
        nextErrors.selectedCertId = 'Please select a certificate.';
      }
      if (!photoDataUrl) {
        nextErrors.photoDataUrl = 'Please upload a certificate photo.';
      }
      if (Object.keys(nextErrors).length > 0) {
        setFormErrors(nextErrors);
        return;
      }

      onAttachPhotoToExisting(selectedCertId, {
        dataUrl: photoDataUrl!,
        filename: photoFilename || 'certificate-photo.png',
      });
      resetForm();
      onClose();
      return;
    }

    const validation = validateNewCertificateInput({
      title,
      issuer,
      category,
      issueDate,
      credentialId,
      verificationUrl,
      photoDataUrl,
      photoFilename,
    });

    if (!validation.valid) {
      setFormErrors(validation.errors as Record<string, string>);
      return;
    }

    const newItem: CertificateItem = {
      id: `cert-custom-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      category: category.trim(),
      subCategories: [],
      issueDate: issueDate.trim() || undefined,
      credentialId: credentialId.trim() || undefined,
      verificationUrl: verificationUrl.trim() || undefined,
      documentUrl: null,
      imageUrl: photoDataUrl!,
      imageFilename: photoFilename || 'certificate-photo.png',
      isAvailable: true,
    };

    onAddNewCertificate(newItem);
    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-cert-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D4AF6A] bg-[#FFFFFF] p-6 text-[#171717] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#171717]/12 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A67C37]">
              Certifications Gallery
            </p>
            <h3
              id="upload-cert-modal-title"
              className="mt-1.5 font-serif text-2xl font-semibold text-[#171717]"
            >
              Upload Certificate Photo
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate upload dialog"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#171717]/20 text-[#171717] transition-colors hover:border-[#D4AF6A] hover:bg-[#F5F1E8] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div
          role="tablist"
          aria-label="Certificate upload mode"
          className="mt-5 grid grid-cols-2 border border-[#171717]/15 bg-[#F5F1E8] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'existing'}
            onClick={() => {
              setMode('existing');
              setFormErrors({});
            }}
            className={`min-h-[40px] px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              mode === 'existing'
                ? 'bg-[#171717] text-[#D4AF6A]'
                : 'text-[#171717]/75 hover:text-[#171717]'
            }`}
          >
            Attach to Existing
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'new'}
            onClick={() => {
              setMode('new');
              setFormErrors({});
            }}
            className={`min-h-[40px] px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              mode === 'new'
                ? 'bg-[#171717] text-[#D4AF6A]'
                : 'text-[#171717]/75 hover:text-[#171717]'
            }`}
          >
            Add New Certificate
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {mode === 'existing' ? (
            <div>
              <label
                htmlFor="existing-cert-select"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
              >
                Select Certificate Slot
              </label>
              <select
                id="existing-cert-select"
                value={selectedCertId}
                onChange={(e) => setSelectedCertId(e.target.value)}
                className="mt-2 min-h-[44px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
              >
                {certificates.map((cert) => (
                  <option key={cert.id} value={cert.id}>
                    {cert.title} — {cert.issuer}
                  </option>
                ))}
              </select>
              {formErrors.selectedCertId && (
                <p className="mt-1.5 text-xs font-medium text-[#991B1B]" role="alert">
                  {formErrors.selectedCertId}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="new-cert-title"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Certificate Title
                  </label>
                  <input
                    id="new-cert-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Python Data Science Certificate"
                    className="mt-2 min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {formErrors.title && (
                    <p className="mt-1 text-xs font-medium text-[#991B1B]" role="alert">
                      {formErrors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="new-cert-issuer"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Issuing Organization
                  </label>
                  <input
                    id="new-cert-issuer"
                    type="text"
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    placeholder="e.g. GUVI, IEEE, Udemy"
                    className="mt-2 min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {formErrors.issuer && (
                    <p className="mt-1 text-xs font-medium text-[#991B1B]" role="alert">
                      {formErrors.issuer}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="new-cert-category"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Category
                  </label>
                  <select
                    id="new-cert-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-2 min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
                  >
                    {UPLOADABLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-cert-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Issue Date (Optional)
                  </label>
                  <input
                    id="new-cert-date"
                    type="text"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    placeholder="e.g. July 2024"
                    className="mt-2 min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-cert-id"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Credential ID (Optional)
                  </label>
                  <input
                    id="new-cert-id"
                    type="text"
                    value={credentialId}
                    onChange={(e) => setCredentialId(e.target.value)}
                    placeholder="Optional ID"
                    className="mt-2 min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-cert-url"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                >
                  Verification URL (Optional)
                </label>
                <input
                  id="new-cert-url"
                  type="url"
                  value={verificationUrl}
                  onChange={(e) => setVerificationUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-2 min-h-[42px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#D4AF6A] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Photo File Picker */}
          <div>
            <label
              htmlFor="certificate-photo-file-input"
              className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
            >
              Certificate Photo (PNG, JPG, WEBP — max 5 MB)
            </label>

            <input
              ref={fileInputRef}
              id="certificate-photo-file-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />

            <div className="mt-2 border border-dashed border-[#A67C37] bg-[#F5F1E8]/60 p-5 text-center">
              {photoDataUrl ? (
                <div className="space-y-3">
                  <div className="mx-auto max-h-56 overflow-hidden border border-[#171717]/15 bg-[#171717]">
                    <img
                      src={photoDataUrl}
                      alt={photoFilename || 'Selected certificate preview'}
                      className="mx-auto max-h-56 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="text-xs font-medium text-[#171717]/75">
                      {photoFilename}
                    </span>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-semibold underline text-[#A67C37] hover:text-[#171717] cursor-pointer"
                    >
                      Choose Another Photo
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full flex-col items-center justify-center py-6 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-[#D4AF6A] bg-[#FFFFFF] text-[#A67C37]">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="mt-3 text-sm font-semibold text-[#171717]">
                    Select a certificate photo from your device
                  </span>
                  <span className="mt-1 text-xs text-[#171717]/65">
                    Saved locally in your browser for instant gallery preview
                  </span>
                </button>
              )}
            </div>

            {(fileError || formErrors.photoDataUrl) && (
              <p className="mt-1.5 text-xs font-medium text-[#991B1B]" role="alert">
                {fileError || formErrors.photoDataUrl}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#171717]/12 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] border border-[#171717]/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171717] transition-colors hover:border-[#171717] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#171717] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Certificate Photo</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
