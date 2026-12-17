import { useRef, useState, type ChangeEvent } from 'react';
import {
  Award,
  Camera,
  Eye,
  Film,
  ImagePlus,
  Mountain,
  Play,
  Trash2,
  Video,
} from 'lucide-react';
import {
  TREKKING_JOURNEY,
  type TrekkingVideoItem,
} from '../data/portfolioData';
import {
  validateCertificateImageFile,
  validateTrekkingVideoFile,
  type TrekkingCertificateItem,
  type TrekkingPhotoItem,
  type UploadedCertificatePhoto,
} from '../utils/portfolioUtils';

interface TrekkingSectionProps {
  photos: TrekkingPhotoItem[];
  certificate: TrekkingCertificateItem;
  videos: TrekkingVideoItem[];
  onAttachPhoto: (mediaId: string, photo: UploadedCertificatePhoto) => void;
  onRemovePhoto: (mediaId: string) => void;
  onPreviewCertificate: () => void;
  uploadNotice: string | null;
  onAttachVideo: (videoId: string, file: File) => void;
  onRemoveVideo: (videoId: string) => void;
  videoNotice: string | null;
}

export function TrekkingSection({
  photos,
  certificate,
  videos,
  onAttachPhoto,
  onRemovePhoto,
  onPreviewCertificate,
  uploadNotice,
  onAttachVideo,
  onRemoveVideo,
  videoNotice,
}: TrekkingSectionProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const videoInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const triggerUpload = (mediaId: string) => {
    const input = inputRefs.current[mediaId];
    if (input) {
      input.value = '';
      input.click();
    }
  };

  const handleFileChange = (mediaId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateCertificateImageFile(file);
    if (!validation.valid) {
      setUploadError(validation.error ?? 'Invalid image file.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAttachPhoto(mediaId, {
          dataUrl: reader.result,
          filename: file.name,
        });
      }
    };
    reader.onerror = () => {
      setUploadError('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
  };

  const triggerVideoUpload = (videoId: string) => {
    const input = videoInputRefs.current[videoId];
    if (input) {
      input.value = '';
      input.click();
    }
  };

  const handleVideoFileChange = (
    videoId: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateTrekkingVideoFile(file);
    if (!validation.valid) {
      setVideoError(validation.error ?? 'Invalid video file.');
      return;
    }

    setVideoError(null);
    onAttachVideo(videoId, file);
  };

  return (
    <>
      {/* Section 12: Trekking & Personal Achievements */}
      <section
        id="trekking"
        className="bg-[#0B0B0B] py-20 text-[#FFFFFF] border-t border-[#D4AF6A]/15 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                TREKKING & PERSONAL ACHIEVEMENTS
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FFFFFF] text-balance sm:text-4xl">
                {TREKKING_JOURNEY.heading}
              </h2>
              <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
              <p className="mt-6 text-lg font-serif text-[#D4AF6A]">
                {TREKKING_JOURNEY.title} · {TREKKING_JOURNEY.timeframe}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#FFFFFF]/80">
                {TREKKING_JOURNEY.story}
              </p>
            </div>

            <div className="lg:col-span-5 border border-[#D4AF6A]/35 bg-[#171717] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                Documented Record · {TREKKING_JOURNEY.achievementDate}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FFFFFF]/80">
                {TREKKING_JOURNEY.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D4AF6A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {(uploadError || uploadNotice) && (
            <div
              role="status"
              className={`mt-8 border px-4 py-3 text-xs font-medium ${
                uploadError
                  ? 'border-[#F87171]/50 bg-[#171717] text-[#FCA5A5]'
                  : 'border-[#D4AF6A]/60 bg-[#171717] text-[#F5F1E8]'
              }`}
            >
              {uploadError || uploadNotice}
            </div>
          )}

          {/* Trekking Photographs Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {photos.map((photo) => (
              <figure
                key={photo.id}
                className="flex flex-col justify-between border border-[#FFFFFF]/12 bg-[#171717] transition-colors duration-200 hover:border-[#D4AF6A]/60"
              >
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-[#0B0B0B] text-center">
                  {photo.imageUrl ? (
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center p-6">
                      <Mountain className="h-8 w-8 text-[#D4AF6A]/80 stroke-[1.4]" aria-hidden="true" />
                      <p className="mt-3 text-xs font-medium text-[#FFFFFF]/80">
                        Original trekking photograph pending upload
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#D4AF6A]/80">
                        <Camera className="h-3 w-3" aria-hidden="true" />
                        <span>{photo.filename}</span>
                      </p>
                    </div>
                  )}
                </div>

                <figcaption className="flex flex-col gap-3 border-t border-[#FFFFFF]/10 px-5 py-4">
                  <span className="text-xs font-medium text-[#FFFFFF]/85">
                    {photo.caption}
                  </span>

                  <input
                    id={`trek-file-${photo.id}`}
                    ref={(el) => {
                      inputRefs.current[photo.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    tabIndex={-1}
                    aria-hidden="true"
                    onChange={(e) => handleFileChange(photo.id, e)}
                    className="sr-only"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => triggerUpload(photo.id)}
                      aria-label={`${photo.imageUrl ? 'Change photo for' : 'Attach photo to'} ${photo.caption}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#D4AF6A]/70 bg-[#0B0B0B] px-3 py-1.5 text-xs font-semibold text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                    >
                      <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{photo.imageUrl ? 'Change Photo' : 'Attach Photo'}</span>
                    </button>

                    {photo.imageUrl && (
                      <button
                        type="button"
                        onClick={() => onRemovePhoto(photo.id)}
                        aria-label={`Remove attached photo for ${photo.caption}`}
                        className="inline-flex min-h-[36px] items-center gap-1 border border-[#FFFFFF]/20 px-2.5 py-1.5 text-xs font-medium text-[#FFFFFF]/75 transition-colors hover:border-[#F87171] hover:text-[#FCA5A5] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Sandakphu–Phalut Circuit Certificate Subsection */}
          <div className="mt-14 border-t border-[#D4AF6A]/20 pt-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                TREKKING CERTIFICATE
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl">
                {certificate.title}
              </h3>
            </div>

            <input
              id={`trek-file-${certificate.id}`}
              ref={(el) => {
                inputRefs.current[certificate.id] = el;
              }}
              type="file"
              accept="image/*"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(e) => handleFileChange(certificate.id, e)}
              className="sr-only"
            />

            <article className="mt-6 grid grid-cols-1 border border-[#D4AF6A]/45 bg-[#171717] lg:grid-cols-12">
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-[#FFFFFF]/10 bg-[#0B0B0B] text-center lg:col-span-5 lg:aspect-auto lg:min-h-[250px] lg:border-r lg:border-b-0">
                {certificate.imageUrl ? (
                  <img
                    src={certificate.imageUrl}
                    alt={certificate.title}
                    referrerPolicy="no-referrer"
                    className="h-full max-h-[320px] w-full object-contain bg-[#0B0B0B] p-3"
                  />
                ) : (
                  <div className="flex flex-col items-center p-6">
                    <Award className="h-9 w-9 text-[#D4AF6A]" aria-hidden="true" />
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]">
                      Certificate Scan Pending Upload
                    </p>
                    <p className="mt-1 text-[11px] text-[#FFFFFF]/65">
                      {certificate.filename}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
                    {certificate.route}
                  </p>
                  <h4 className="mt-2 font-serif text-2xl font-semibold text-[#FFFFFF]">
                    {certificate.title}
                  </h4>
                  <div className="mt-4 space-y-1.5 text-sm text-[#FFFFFF]/80 tabular-nums">
                    <p>Achievement Date: {certificate.date}</p>
                    <p>Expedition Period: {certificate.timeframe}</p>
                    {certificate.imageUrl && (
                      <p className="text-xs text-[#D4AF6A]">
                        Attached File: {certificate.filename}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#FFFFFF]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => triggerUpload(certificate.id)}
                    aria-label={`${certificate.imageUrl ? 'Replace certificate photo for' : 'Attach certificate photo for'} ${certificate.title}`}
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#D4AF6A] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B0B0B] transition-colors hover:bg-[#F5F1E8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                    <span>{certificate.imageUrl ? 'Replace Certificate Photo' : 'Attach Certificate Photo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onPreviewCertificate}
                    className="inline-flex min-h-[42px] items-center gap-2 border border-[#D4AF6A]/70 bg-[#0B0B0B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>

                  {certificate.imageUrl && (
                    <button
                      type="button"
                      onClick={() => onRemovePhoto(certificate.id)}
                      aria-label={`Remove certificate photo for ${certificate.title}`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 border border-[#FFFFFF]/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]/80 transition-colors hover:border-[#F87171] hover:text-[#FCA5A5] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 13: Trekking Video Gallery */}
      <section
        id="trekking-videos"
        className="bg-[#171717] py-20 text-[#FFFFFF] border-t border-[#D4AF6A]/15 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
              ORIGINAL FOOTAGE ARCHIVE
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#FFFFFF] text-balance sm:text-4xl">
              Trekking Video Gallery
            </h2>
            <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
          </div>

          {(videoError || videoNotice) && (
            <div
              role="status"
              className={`mt-8 border px-4 py-3 text-xs font-medium ${
                videoError
                  ? 'border-[#F87171]/50 bg-[#0B0B0B] text-[#FCA5A5]'
                  : 'border-[#D4AF6A]/60 bg-[#0B0B0B] text-[#F5F1E8]'
              }`}
            >
              {videoError || videoNotice}
            </div>
          )}

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {videos.map((video) => (
              <article
                key={video.id}
                className="flex flex-col justify-between border border-[#FFFFFF]/12 bg-[#0B0B0B] transition-colors duration-200 hover:border-[#D4AF6A]/60"
              >
                <div className="aspect-video w-full border-b border-[#FFFFFF]/10 bg-[#0B0B0B]">
                  {video.videoUrl ? (
                    <video
                      key={video.videoUrl}
                      src={video.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain bg-[#0B0B0B]"
                      aria-label={`${video.title} (${video.filename})`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-14 w-14 items-center justify-center border border-[#D4AF6A]/50 bg-[#171717] text-[#D4AF6A]">
                        <Play className="h-6 w-6 translate-x-0.5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 font-serif text-lg font-medium text-[#FFFFFF]">
                        {video.filename}
                      </p>
                      <p className="mt-1 text-xs text-[#FFFFFF]/65">
                        Original video asset pending upload — native HTML5 player ready
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#FFFFFF]">
                        {video.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#FFFFFF]/70">
                        {video.location} · {video.date}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF6A] shrink-0">
                      <Film className="h-4 w-4" aria-hidden="true" />
                      <span className="max-w-[160px] truncate">{video.filename}</span>
                    </span>
                  </div>

                  <input
                    id={`trek-video-file-${video.id}`}
                    ref={(el) => {
                      videoInputRefs.current[video.id] = el;
                    }}
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/*"
                    tabIndex={-1}
                    aria-hidden="true"
                    onChange={(e) => handleVideoFileChange(video.id, e)}
                    className="sr-only"
                  />

                  <div className="flex flex-wrap items-center gap-2 border-t border-[#FFFFFF]/10 px-6 py-4">
                    <button
                      type="button"
                      onClick={() => triggerVideoUpload(video.id)}
                      aria-label={`${video.videoUrl ? 'Change video for' : 'Attach video to'} ${video.title}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D4AF6A]/70 bg-[#171717] px-3.5 py-1.5 text-xs font-semibold text-[#D4AF6A] transition-colors hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
                    >
                      <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{video.videoUrl ? 'Change Video' : 'Attach Video'}</span>
                    </button>

                    {video.videoUrl && (
                      <button
                        type="button"
                        onClick={() => onRemoveVideo(video.id)}
                        aria-label={`Remove attached video for ${video.title}`}
                        className="inline-flex min-h-[38px] items-center gap-1 border border-[#FFFFFF]/20 px-3 py-1.5 text-xs font-medium text-[#FFFFFF]/75 transition-colors hover:border-[#F87171] hover:text-[#FCA5A5] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
