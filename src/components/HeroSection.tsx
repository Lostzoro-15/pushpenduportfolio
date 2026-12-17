import { useRef, useState, type ChangeEvent } from 'react';
import { ArrowRight, ImagePlus, Trash2, User } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import {
  validateCertificateImageFile,
  type UploadedCertificatePhoto,
} from '../utils/portfolioUtils';

interface HeroSectionProps {
  portraitUrl?: string | null;
  hasCustomPortrait?: boolean;
  onAttachPortrait?: (photo: UploadedCertificatePhoto) => void;
  onRemovePortrait?: () => void;
}

export function HeroSection({
  portraitUrl = PORTFOLIO_PROFILE.portraitUrl,
  hasCustomPortrait = false,
  onAttachPortrait,
  onRemovePortrait,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const triggerUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateCertificateImageFile(file);
    if (!validation.valid) {
      setUploadError(validation.error ?? 'Invalid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadError(null);
        onAttachPortrait?.({
          dataUrl: reader.result,
          filename: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B0B0B] text-[#FFFFFF] border-b border-[#D4AF6A]/15"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-28">
        <div className="animate-fade-up lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
            {PORTFOLIO_PROFILE.heroLabel}
          </p>

          <p className="mt-2 mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#FFFFFF] sm:text-base">
            {PORTFOLIO_PROFILE.fullName.toUpperCase()}
          </p>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#FFFFFF] text-balance sm:text-5xl lg:text-[3.75rem]">
            {PORTFOLIO_PROFILE.heroTitlePrefix}{' '}
            <span className="text-[#D4AF6A]">{PORTFOLIO_PROFILE.heroTitleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FFFFFF]/80 sm:text-lg">
            {PORTFOLIO_PROFILE.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors duration-200 hover:bg-[#A67C37] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center border border-[#FFFFFF]/30 px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-12 border-t border-[#FFFFFF]/12 pt-6">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#FFFFFF]/70 sm:gap-x-3 sm:text-xs sm:tracking-[0.16em]">
              {PORTFOLIO_PROFILE.heroMeta.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#D4AF6A]">
                      •
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="animate-fade-up-delay lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[380px]">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              tabIndex={-1}
              aria-hidden="true"
              onChange={handleFileChange}
              className="sr-only"
            />

            <div className="group relative w-full pr-3 pb-3 sm:pr-4 sm:pb-4">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 border border-[#D4AF6A]/45 bg-[#171717]"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D4AF6A] bg-[#171717] shadow-2xl">
                {portraitUrl ? (
                  <>
                    <img
                      src={portraitUrl}
                      alt="Puspendu Ghosh — MBA Portfolio Portrait"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/40 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={triggerUpload}
                        aria-label="Change Portfolio Portrait photo"
                        className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#D4AF6A]/80 bg-[#0B0B0B]/90 px-3 py-1 text-xs font-semibold text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Change Photo</span>
                      </button>

                      {hasCustomPortrait && onRemovePortrait && (
                        <button
                          type="button"
                          onClick={() => {
                            setUploadError(null);
                            onRemovePortrait();
                          }}
                          aria-label="Remove uploaded Portfolio Portrait photo"
                          className="inline-flex min-h-[34px] items-center gap-1 border border-[#FFFFFF]/25 bg-[#0B0B0B]/90 px-2.5 py-1 text-xs font-medium text-[#FFFFFF]/85 transition-colors hover:border-[#F87171] hover:text-[#FCA5A5] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center sm:p-8">
                    <div className="flex w-full items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#D4AF6A]/80">
                      <span>{PORTFOLIO_PROFILE.monogram}</span>
                      <span>Portfolio Portrait</span>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                      <div className="flex h-24 w-24 items-center justify-center border border-[#D4AF6A]/50 bg-[#0B0B0B] text-[#D4AF6A]">
                        <User className="h-10 w-10 stroke-[1.25]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-serif text-xl font-medium text-[#FFFFFF]">
                          {PORTFOLIO_PROFILE.fullName}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#D4AF6A]">
                          MBA · Business Analytics
                        </p>
                      </div>
                    </div>

                    <div className="flex w-full flex-col items-center gap-3 border-t border-[#FFFFFF]/12 pt-4">
                      <p className="text-xs text-[#FFFFFF]/65">
                        Professional photograph pending upload
                      </p>
                      <button
                        type="button"
                        onClick={triggerUpload}
                        aria-label="Upload photo to Portfolio Portrait"
                        className="inline-flex min-h-[38px] items-center gap-2 border border-[#D4AF6A] bg-[#0B0B0B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Upload Photo</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {uploadError && (
              <div
                role="status"
                className="mt-3 mr-3 border border-[#F87171]/50 bg-[#171717] px-3.5 py-2.5 text-xs font-medium text-[#FCA5A5] sm:mr-4"
              >
                {uploadError}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
