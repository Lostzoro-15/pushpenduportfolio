import type { CertificateItem, TrekkingVideoItem } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface UploadedCertificatePhoto {
  dataUrl: string;
  filename: string;
}

export interface NewCertificateInput {
  title: string;
  issuer: string;
  category: string;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  photoDataUrl: string | null;
  photoFilename?: string;
}

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function validateCertificateImageFile(file: {
  type: string;
  size: number;
  name?: string;
}): { valid: boolean; error?: string } {
  const mime = file.type.toLowerCase();
  const hasImageExt = file.name
    ? /\.(png|jpe?g|webp|gif|avif)$/i.test(file.name)
    : false;

  if (!ALLOWED_IMAGE_MIME_TYPES.has(mime) && !hasImageExt) {
    return {
      valid: false,
      error: 'Please choose a valid image file (PNG, JPG, WEBP, or GIF).',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'The selected image file appears to be empty.',
    };
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      error: 'Image size must be 5 MB or smaller.',
    };
  }

  return { valid: true };
}

export function validateNewCertificateInput(input: NewCertificateInput): {
  valid: boolean;
  errors: Partial<Record<keyof NewCertificateInput, string>>;
} {
  const errors: Partial<Record<keyof NewCertificateInput, string>> = {};

  if (!input.title.trim()) {
    errors.title = 'Please enter a certificate title.';
  }

  if (!input.issuer.trim()) {
    errors.issuer = 'Please enter the issuing organization.';
  }

  if (!input.category.trim()) {
    errors.category = 'Please select a category.';
  }

  if (!input.photoDataUrl) {
    errors.photoDataUrl = 'Please upload a certificate photo.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function mergeCertificatesWithUploads(
  baseCertificates: CertificateItem[],
  uploadedPhotos: Record<string, UploadedCertificatePhoto>,
  customCertificates: CertificateItem[]
): CertificateItem[] {
  const mergedBase = baseCertificates.map((cert) => {
    const uploaded = uploadedPhotos[cert.id];
    if (!uploaded) return cert;
    return {
      ...cert,
      imageUrl: uploaded.dataUrl,
      imageFilename: uploaded.filename,
      isAvailable: true,
    };
  });

  const mergedCustom = customCertificates.map((cert) => {
    const uploaded = uploadedPhotos[cert.id];
    if (!uploaded) return cert;
    return {
      ...cert,
      imageUrl: uploaded.dataUrl,
      imageFilename: uploaded.filename,
      isAvailable: true,
    };
  });

  return [...mergedCustom, ...mergedBase];
}

export interface TrekkingPhotoItem {
  id: string;
  caption: string;
  filename: string;
  imageUrl: string | null;
}

export interface TrekkingCertificateItem {
  id: string;
  title: string;
  route: string;
  timeframe: string;
  date: string;
  filename: string;
  imageUrl: string | null;
}

export function mergeTrekkingMediaWithUploads(
  photos: TrekkingPhotoItem[],
  certificate: TrekkingCertificateItem,
  uploadedPhotos: Record<string, UploadedCertificatePhoto>
): {
  photos: TrekkingPhotoItem[];
  certificate: TrekkingCertificateItem;
} {
  const mergedPhotos = photos.map((photo) => {
    const uploaded = uploadedPhotos[photo.id];
    if (!uploaded) return photo;
    return {
      ...photo,
      filename: uploaded.filename,
      imageUrl: uploaded.dataUrl,
    };
  });

  const uploadedCert = uploadedPhotos[certificate.id];
  const mergedCertificate = uploadedCert
    ? {
        ...certificate,
        filename: uploadedCert.filename,
        imageUrl: uploadedCert.dataUrl,
      }
    : certificate;

  return {
    photos: mergedPhotos,
    certificate: mergedCertificate,
  };
}

export interface UploadedTrekkingVideo {
  objectUrl: string;
  filename: string;
}

const ALLOWED_VIDEO_MIME_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/ogg',
  'video/x-m4v',
]);

const MAX_VIDEO_BYTES = 500 * 1024 * 1024;

export function validateTrekkingVideoFile(file: {
  type: string;
  size: number;
  name?: string;
}): { valid: boolean; error?: string } {
  const mime = file.type.toLowerCase();
  const hasVideoExt = file.name
    ? /\.(mp4|mov|webm|m4v|ogv)$/i.test(file.name)
    : false;

  if (!ALLOWED_VIDEO_MIME_TYPES.has(mime) && !hasVideoExt) {
    return {
      valid: false,
      error: 'Please choose a valid video file (MP4, MOV, WEBM, or OGV).',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'The selected video file appears to be empty.',
    };
  }

  if (file.size > MAX_VIDEO_BYTES) {
    return {
      valid: false,
      error: 'Video size must be 500 MB or smaller.',
    };
  }

  return { valid: true };
}

export function mergeTrekkingVideosWithUploads(
  videos: TrekkingVideoItem[],
  uploadedVideos: Record<string, UploadedTrekkingVideo>
): TrekkingVideoItem[] {
  return videos.map((video) => {
    const uploaded = uploadedVideos[video.id];
    if (!uploaded) return video;
    return {
      ...video,
      filename: uploaded.filename,
      videoUrl: uploaded.objectUrl,
    };
  });
}

export function filterCertificates(
  certificates: CertificateItem[],
  searchQuery: string,
  selectedCategory: string
): CertificateItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedCat = selectedCategory.trim();

  return certificates.filter((cert) => {
    const matchesCategory =
      !normalizedCat ||
      normalizedCat === 'All' ||
      cert.category === normalizedCat ||
      cert.subCategories.includes(normalizedCat);

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      cert.title,
      cert.issuer,
      cert.category,
      ...cert.subCategories,
      cert.credentialId ?? '',
      cert.issueDate ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const emailTrimmed = input.email.trim();
  if (!emailTrimmed) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoLink(recipientEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(input.subject.trim() || 'Portfolio Inquiry');
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\n${input.message.trim()}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function resolvePortfolioPortrait(
  defaultPortraitUrl: string | null,
  uploadedPortrait: UploadedCertificatePhoto | null
): {
  portraitUrl: string | null;
  portraitFilename?: string;
  hasCustomPortrait: boolean;
} {
  if (uploadedPortrait?.dataUrl) {
    return {
      portraitUrl: uploadedPortrait.dataUrl,
      portraitFilename: uploadedPortrait.filename,
      hasCustomPortrait: true,
    };
  }

  return {
    portraitUrl: defaultPortraitUrl,
    hasCustomPortrait: false,
  };
}

export interface UploadedCvDocument {
  objectUrl: string;
  filename: string;
  mimeType: string;
  size: number;
}

const ALLOWED_CV_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
]);

const MAX_CV_BYTES = 10 * 1024 * 1024;

export function validateCvFile(file: {
  type: string;
  size: number;
  name?: string;
}): { valid: boolean; error?: string } {
  const mime = file.type.toLowerCase();
  const hasAllowedExt = file.name
    ? /\.(pdf|docx?|png|jpe?g|webp)$/i.test(file.name)
    : false;

  if (!ALLOWED_CV_MIME_TYPES.has(mime) && !hasAllowedExt) {
    return {
      valid: false,
      error: 'Please upload a PDF, DOC/DOCX, or image CV file.',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'The selected CV file appears to be empty.',
    };
  }

  if (file.size > MAX_CV_BYTES) {
    return {
      valid: false,
      error: 'CV file size must be 10 MB or smaller.',
    };
  }

  return { valid: true };
}
