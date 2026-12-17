/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificatePreviewModal } from './components/CertificatePreviewModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { DocumentPreviewModal } from './components/DocumentPreviewModal';
import { EducationTimeline } from './components/EducationTimeline';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InterestsSection } from './components/InterestsSection';
import { InternshipSection } from './components/InternshipSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { SkillsSection } from './components/SkillsSection';
import { SportsSection } from './components/SportsSection';
import { TrekkingSection } from './components/TrekkingSection';
import {
  CERTIFICATES,
  PORTFOLIO_PROFILE,
  TREKKING_JOURNEY,
  TREKKING_VIDEOS,
  type CertificateItem,
  type InternshipItem,
  type ProjectItem,
} from './data/portfolioData';
import {
  mergeCertificatesWithUploads,
  mergeTrekkingMediaWithUploads,
  mergeTrekkingVideosWithUploads,
  resolvePortfolioPortrait,
  type UploadedCertificatePhoto,
  type UploadedCvDocument,
  type UploadedTrekkingVideo,
} from './utils/portfolioUtils';
import {
  deleteCvBlob,
  loadCvBlob,
  saveCvBlob,
} from './utils/cvStorage';
import {
  deleteTrekkingVideoBlob,
  loadAllTrekkingVideoBlobs,
  saveTrekkingVideoBlob,
} from './utils/trekkingVideoStorage';

const CERT_PHOTOS_STORAGE_KEY = 'pg_portfolio_cert_photos_v1';
const CUSTOM_CERTS_STORAGE_KEY = 'pg_portfolio_custom_certs_v1';
const TREKKING_PHOTOS_STORAGE_KEY = 'pg_portfolio_trekking_photos_v1';
const PORTRAIT_PHOTO_STORAGE_KEY = 'pg_portfolio_portrait_photo_v1';

const TRACKED_NAV_SECTIONS: Array<{ id: string; navId: string }> = [
  { id: 'home', navId: 'home' },
  { id: 'about', navId: 'about' },
  { id: 'education', navId: 'about' },
  { id: 'internships', navId: 'about' },
  { id: 'skills', navId: 'about' },
  { id: 'projects', navId: 'projects' },
  { id: 'research', navId: 'projects' },
  { id: 'certifications', navId: 'certifications' },
  { id: 'achievements', navId: 'certifications' },
  { id: 'sports', navId: 'certifications' },
  { id: 'trekking', navId: 'certifications' },
  { id: 'contact', navId: 'contact' },
];

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);
  const [selectedInternship, setSelectedInternship] = useState<InternshipItem | null>(
    null
  );
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const [uploadedPhotos, setUploadedPhotos] = useState<
    Record<string, UploadedCertificatePhoto>
  >(() => readJsonStorage(CERT_PHOTOS_STORAGE_KEY, {}));

  const [customCertificates, setCustomCertificates] = useState<CertificateItem[]>(
    () => readJsonStorage(CUSTOM_CERTS_STORAGE_KEY, [])
  );
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const [trekkingUploads, setTrekkingUploads] = useState<
    Record<string, UploadedCertificatePhoto>
  >(() => readJsonStorage(TREKKING_PHOTOS_STORAGE_KEY, {}));
  const [trekkingNotice, setTrekkingNotice] = useState<string | null>(null);

  const [trekkingVideoUploads, setTrekkingVideoUploads] = useState<
    Record<string, UploadedTrekkingVideo>
  >({});
  const [videoNotice, setVideoNotice] = useState<string | null>(null);
  const videoUrlsRef = useRef<Record<string, string>>({});

  const [uploadedPortrait, setUploadedPortrait] =
    useState<UploadedCertificatePhoto | null>(() =>
      readJsonStorage(PORTRAIT_PHOTO_STORAGE_KEY, null)
    );

  const [uploadedCv, setUploadedCv] = useState<UploadedCvDocument | null>(null);
  const [cvNotice, setCvNotice] = useState<string | null>(null);
  const cvUrlRef = useRef<string | null>(null);

  const mergedCertificates = useMemo(
    () => mergeCertificatesWithUploads(CERTIFICATES, uploadedPhotos, customCertificates),
    [uploadedPhotos, customCertificates]
  );

  const mergedTrekking = useMemo(
    () =>
      mergeTrekkingMediaWithUploads(
        TREKKING_JOURNEY.photos,
        TREKKING_JOURNEY.certificate,
        trekkingUploads
      ),
    [trekkingUploads]
  );

  const mergedVideos = useMemo(
    () => mergeTrekkingVideosWithUploads(TREKKING_VIDEOS, trekkingVideoUploads),
    [trekkingVideoUploads]
  );

  const trekkingCertificateItem: CertificateItem = useMemo(
    () => ({
      id: mergedTrekking.certificate.id,
      title: mergedTrekking.certificate.title,
      issuer: mergedTrekking.certificate.route,
      category: 'Trekking Achievement',
      subCategories: [],
      issueDate: mergedTrekking.certificate.date,
      documentUrl: null,
      imageUrl: mergedTrekking.certificate.imageUrl,
      imageFilename: mergedTrekking.certificate.imageUrl
        ? mergedTrekking.certificate.filename
        : undefined,
      isAvailable: Boolean(mergedTrekking.certificate.imageUrl),
    }),
    [mergedTrekking.certificate]
  );

  const selectedCert = useMemo(() => {
    if (!selectedCertId) return null;
    if (selectedCertId === trekkingCertificateItem.id) {
      return trekkingCertificateItem;
    }
    return mergedCertificates.find((c) => c.id === selectedCertId) ?? null;
  }, [mergedCertificates, trekkingCertificateItem, selectedCertId]);

  const persistPhotos = (next: Record<string, UploadedCertificatePhoto>) => {
    try {
      window.localStorage.setItem(CERT_PHOTOS_STORAGE_KEY, JSON.stringify(next));
      return true;
    } catch {
      setUploadNotice(
        'Photo saved for this session, but browser storage quota prevented permanent saving.'
      );
      return false;
    }
  };

  const persistCustomCertificates = (next: CertificateItem[]) => {
    try {
      window.localStorage.setItem(CUSTOM_CERTS_STORAGE_KEY, JSON.stringify(next));
      return true;
    } catch {
      setUploadNotice(
        'Certificate added for this session, but browser storage quota prevented permanent saving.'
      );
      return false;
    }
  };

  const handleAttachPhoto = (
    certificateId: string,
    photo: UploadedCertificatePhoto
  ) => {
    setUploadedPhotos((prev) => {
      const next = { ...prev, [certificateId]: photo };
      if (persistPhotos(next)) {
        setUploadNotice(`Uploaded "${photo.filename}" to certificate gallery.`);
      }
      return next;
    });
  };

  const handleRemovePhoto = (certificateId: string) => {
    setUploadedPhotos((prev) => {
      const next = { ...prev };
      delete next[certificateId];
      persistPhotos(next);
      return next;
    });
    setCustomCertificates((prev) => {
      const isCustom = prev.some((c) => c.id === certificateId);
      if (!isCustom) return prev;
      const next = prev.filter((c) => c.id !== certificateId);
      persistCustomCertificates(next);
      return next;
    });
    setUploadNotice('Removed uploaded certificate photo.');
  };

  const handleAddNewCertificate = (certificate: CertificateItem) => {
    setCustomCertificates((prev) => {
      const next = [certificate, ...prev];
      if (persistCustomCertificates(next)) {
        setUploadNotice(`Added "${certificate.title}" to certificate gallery.`);
      }
      return next;
    });
  };

  const persistTrekkingUploads = (next: Record<string, UploadedCertificatePhoto>) => {
    try {
      window.localStorage.setItem(TREKKING_PHOTOS_STORAGE_KEY, JSON.stringify(next));
      return true;
    } catch {
      setTrekkingNotice(
        'Photo saved for this session, but browser storage quota prevented permanent saving.'
      );
      return false;
    }
  };

  const handleAttachTrekkingMedia = (
    mediaId: string,
    photo: UploadedCertificatePhoto
  ) => {
    setTrekkingUploads((prev) => {
      const next = { ...prev, [mediaId]: photo };
      if (persistTrekkingUploads(next)) {
        setTrekkingNotice(`Attached "${photo.filename}" to Beyond the Ordinary.`);
      }
      return next;
    });
  };

  const handleRemoveTrekkingMedia = (mediaId: string) => {
    setTrekkingUploads((prev) => {
      const next = { ...prev };
      delete next[mediaId];
      persistTrekkingUploads(next);
      return next;
    });
    setTrekkingNotice('Removed attached trekking media.');
  };

  const handleAttachPortrait = (photo: UploadedCertificatePhoto) => {
    setUploadedPortrait(photo);
    try {
      window.localStorage.setItem(PORTRAIT_PHOTO_STORAGE_KEY, JSON.stringify(photo));
    } catch {
      // ignore storage quota errors; keeps session portrait active
    }
  };

  const handleRemovePortrait = () => {
    setUploadedPortrait(null);
    try {
      window.localStorage.removeItem(PORTRAIT_PHOTO_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    let active = true;
    loadAllTrekkingVideoBlobs().then((records) => {
      if (!active || records.length === 0) return;
      const loaded: Record<string, UploadedTrekkingVideo> = {};
      for (const rec of records) {
        const objectUrl = URL.createObjectURL(rec.blob);
        videoUrlsRef.current[rec.id] = objectUrl;
        loaded[rec.id] = { objectUrl, filename: rec.filename };
      }
      setTrekkingVideoUploads(loaded);
    });

    return () => {
      active = false;
      for (const url of Object.values(videoUrlsRef.current)) {
        URL.revokeObjectURL(url);
      }
      videoUrlsRef.current = {};
    };
  }, []);

  useEffect(() => {
    let active = true;
    loadCvBlob().then((record) => {
      if (!active || !record) return;
      const objectUrl = URL.createObjectURL(record.blob);
      cvUrlRef.current = objectUrl;
      setUploadedCv({
        objectUrl,
        filename: record.filename,
        mimeType: record.mimeType || record.blob.type,
        size: record.blob.size,
      });
    });

    return () => {
      active = false;
      if (cvUrlRef.current) {
        URL.revokeObjectURL(cvUrlRef.current);
        cvUrlRef.current = null;
      }
    };
  }, []);

  const handleAttachCv = async (file: File) => {
    if (cvUrlRef.current) {
      URL.revokeObjectURL(cvUrlRef.current);
    }

    const objectUrl = URL.createObjectURL(file);
    cvUrlRef.current = objectUrl;
    setUploadedCv({
      objectUrl,
      filename: file.name,
      mimeType: file.type,
      size: file.size,
    });

    const saved = await saveCvBlob(file, file.name, file.type);
    if (saved) {
      setCvNotice(`Uploaded "${file.name}" as your portfolio CV.`);
    } else {
      setCvNotice(
        `Attached "${file.name}" for this session (browser storage unavailable for permanent saving).`
      );
    }
  };

  const handleRemoveCv = async () => {
    if (cvUrlRef.current) {
      URL.revokeObjectURL(cvUrlRef.current);
      cvUrlRef.current = null;
    }
    setUploadedCv(null);
    await deleteCvBlob();
    setCvNotice('Removed uploaded CV file.');
  };

  const handleAttachTrekkingVideo = async (videoId: string, file: File) => {
    const prevUrl = videoUrlsRef.current[videoId];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    videoUrlsRef.current[videoId] = objectUrl;

    setTrekkingVideoUploads((prev) => ({
      ...prev,
      [videoId]: { objectUrl, filename: file.name },
    }));

    const saved = await saveTrekkingVideoBlob(videoId, file, file.name);
    if (saved) {
      setVideoNotice(`Attached "${file.name}" to Trekking Video Gallery.`);
    } else {
      setVideoNotice(
        `Attached "${file.name}" for this session (browser storage unavailable for permanent saving).`
      );
    }
  };

  const handleRemoveTrekkingVideo = async (videoId: string) => {
    const prevUrl = videoUrlsRef.current[videoId];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
      delete videoUrlsRef.current[videoId];
    }

    setTrekkingVideoUploads((prev) => {
      const next = { ...prev };
      delete next[videoId];
      return next;
    });

    await deleteTrekkingVideoBlob(videoId);
    setVideoNotice('Removed attached video from gallery.');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = TRACKED_NAV_SECTIONS.find(
              (item) => item.id === entry.target.id
            );
            if (match) {
              setActiveSection(match.navId);
            }
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    for (const { id } of TRACKED_NAV_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FFFFFF]">
      <Navbar activeSection={activeSection} onOpenCv={() => setCvModalOpen(true)} />

      <main>
        {(() => {
          const resolvedPortrait = resolvePortfolioPortrait(
            PORTFOLIO_PROFILE.portraitUrl,
            uploadedPortrait
          );
          return (
            <HeroSection
              portraitUrl={resolvedPortrait.portraitUrl}
              hasCustomPortrait={resolvedPortrait.hasCustomPortrait}
              onAttachPortrait={handleAttachPortrait}
              onRemovePortrait={handleRemovePortrait}
            />
          );
        })()}
        <AboutSection />
        <EducationTimeline />
        <InternshipSection onViewDocument={setSelectedInternship} />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ResearchSection />
        <CertificationsSection
          certificates={mergedCertificates}
          onPreviewCertificate={(cert) => setSelectedCertId(cert.id)}
          onAttachPhoto={handleAttachPhoto}
          onRemovePhoto={handleRemovePhoto}
          onAddNewCertificate={handleAddNewCertificate}
          uploadNotice={uploadNotice}
        />
        <AchievementsSection />
        <SportsSection />
        <TrekkingSection
          photos={mergedTrekking.photos}
          certificate={mergedTrekking.certificate}
          videos={mergedVideos}
          onAttachPhoto={handleAttachTrekkingMedia}
          onRemovePhoto={handleRemoveTrekkingMedia}
          onPreviewCertificate={() => setSelectedCertId(trekkingCertificateItem.id)}
          uploadNotice={trekkingNotice}
          onAttachVideo={handleAttachTrekkingVideo}
          onRemoveVideo={handleRemoveTrekkingVideo}
          videoNotice={videoNotice}
        />
        <InterestsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertificatePreviewModal
        certificate={selectedCert}
        onClose={() => setSelectedCertId(null)}
        onAttachPhoto={(id, photo) => {
          if (id === trekkingCertificateItem.id) {
            handleAttachTrekkingMedia(id, photo);
          } else {
            handleAttachPhoto(id, photo);
          }
        }}
        onRemovePhoto={(id) => {
          if (id === trekkingCertificateItem.id) {
            handleRemoveTrekkingMedia(id);
          } else {
            handleRemovePhoto(id);
          }
        }}
      />
      <DocumentPreviewModal
        internship={selectedInternship}
        onClose={() => setSelectedInternship(null)}
      />
      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        uploadedCv={uploadedCv}
        onAttachCv={handleAttachCv}
        onRemoveCv={handleRemoveCv}
        cvNotice={cvNotice}
      />
    </div>
  );
}
