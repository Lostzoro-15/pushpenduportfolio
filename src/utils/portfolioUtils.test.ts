import test from 'node:test';
import assert from 'node:assert/strict';
import { CERTIFICATES, TREKKING_JOURNEY, TREKKING_VIDEOS } from '../data/portfolioData';
import {
  buildMailtoLink,
  filterCertificates,
  mergeCertificatesWithUploads,
  mergeTrekkingMediaWithUploads,
  mergeTrekkingVideosWithUploads,
  resolvePortfolioPortrait,
  validateCertificateImageFile,
  validateContactForm,
  validateCvFile,
  validateNewCertificateInput,
  validateTrekkingVideoFile,
} from './portfolioUtils';

test('filterCertificates returns all certificates when query is empty and category is All', () => {
  const results = filterCertificates(CERTIFICATES, '', 'All');
  assert.equal(results.length, CERTIFICATES.length);
});

test('filterCertificates filters by primary category and subcategory', () => {
  const linkedin = filterCertificates(CERTATES(), '', 'LinkedIn Marketing Labs');
  assert.equal(linkedin.length, 4);

  const aiData = filterCertificates(CERTATES(), '', 'AI & Data Analytics');
  assert.ok(aiData.some((c) => c.id === 'cert-eduskills-aiml'));
  assert.ok(aiData.some((c) => c.id === 'cert-guvi-ai-for-india'));
  assert.ok(aiData.some((c) => c.id === 'cert-guvi-chatgpt'));

  const guvi = filterCertificates(CERTATES(), '', 'GUVI');
  assert.equal(guvi.length, 3);
  assert.deepEqual(
    guvi.map((c) => c.title),
    ['PYTHON', 'AI For India 2.0', 'ChatGPT for Everyone']
  );
  assert.deepEqual(
    guvi.map((c) => c.verificationUrl),
    [
      'https://www.guvi.in/verify-certificate?id=vBbK6395120IT69924&course=pythonEng',
      'https://www.guvi.in/verify-certificate?id=9tNw6f522p6W0431r9&course=ai_for_in_en',
      'https://www.guvi.in/verify-certificate?id=I0p2r87T759f926D1z&course=chatgptenglish',
    ]
  );

  const gfg = filterCertificates(CERTATES(), '', 'GeeksforGeeks');
  assert.equal(gfg.length, 2);
  const gfgBootcamp = gfg.find((c) => c.id === 'cert-gfg-cloud-bootcamp');
  assert.ok(gfgBootcamp);
  assert.equal(gfgBootcamp.isAvailable, true);
  assert.equal(
    gfgBootcamp.documentUrl,
    '/assets/aistudio/ec21c23f28e092820e3e22dcd71f711c_47f89453.pdf'
  );

  const iei = filterCertificates(CERTATES(), '', 'IEI');
  assert.equal(iei.length, 1);
  assert.equal(iei[0].id, 'cert-iei-membership');
  assert.equal(iei[0].isAvailable, true);
  assert.equal(iei[0].credentialId, '700091/TIUK/CS/00043');
  assert.equal(
    iei[0].imageUrl,
    '/assets/aistudio/Screenshot_2026-12-01_011706_b24681df.png'
  );

  const karate = filterCertificates(CERTATES(), '', 'Karate');
  assert.equal(karate.length, 4);
  assert.ok(karate.some((c) => c.id === 'cert-karate-yellow-belt'));
  assert.ok(karate.some((c) => c.id === 'cert-karate-orange-belt'));
  assert.ok(karate.some((c) => c.id === 'cert-karate-district'));
  assert.ok(karate.some((c) => c.id === 'cert-karate-state'));

  const ey = filterCertificates(CERTATES(), '', 'Ernst & Young');
  assert.equal(ey.length, 12);
  assert.equal(new Set(ey.map((c) => c.id)).size, 12);
  assert.deepEqual(
    ey.map((c) => c.title),
    [
      'AI Literacy Essentials',
      'AI for Productivity',
      'Prompt Engineering for Study and Work',
      'AI Creativity',
      'AI In Spreadsheets',
      'AI Powered Cybersecurity',
      'Design Thinking & UX/UI Fundamentals',
      'Information & Media Literacy',
      'Agentic AI',
      'Entrepreneurship & Innovation',
      'Responsible AI & Ethics',
      'AI for Career Readiness',
    ]
  );
  assert.ok(ey.every((c) => c.isAvailable));
  assert.ok(ey.every((c) => c.documentUrl?.startsWith('/assets/aistudio/') && c.documentUrl.endsWith('.pdf')));
  assert.ok(ey.every((c) => Boolean(c.issueDate) && Boolean(c.credentialId)));
  assert.equal(new Set(ey.map((c) => c.credentialId)).size, 12);
  assert.equal(new Set(ey.map((c) => c.documentUrl)).size, 12);

  const olympiad = filterCertificates(CERTATES(), '', 'Olympiad');
  assert.equal(olympiad.length, 2);
  assert.deepEqual(
    olympiad.map((c) => c.title),
    ['International Math Olympiad', 'International English Olympiad']
  );

  const infosys = filterCertificates(CERTATES(), '', 'Infosys Springboard');
  assert.equal(infosys.length, 1);
  assert.equal(infosys[0].id, 'cert-infosys-digital-marketing');
  assert.equal(infosys[0].title, 'Digital Marketing Beginner');
  assert.equal(infosys[0].isAvailable, true);
  assert.equal(infosys[0].imageUrl, '/assets/aistudio/image_8a2b662f.png');
});

function CERTATES() {
  return CERTIFICATES;
}

test('filterCertificates searches by title, issuer, and credential ID', () => {
  const byId = filterCertificates(CERTIFICATES, '4774e6a442991a604291368ae58a34d8', 'All');
  assert.equal(byId.length, 1);
  assert.equal(byId[0].id, 'cert-eduskills-aiml');

  const byEyStartId = filterCertificates(CERTIFICATES, 'G22VX1MXHFIA8', 'All');
  assert.equal(byEyStartId.length, 1);
  assert.equal(byEyStartId[0].id, 'cert-ey-1');

  const byEyEndId = filterCertificates(CERTIFICATES, '6ZJOETNF8AQ8F', 'All');
  assert.equal(byEyEndId.length, 1);
  assert.equal(byEyEndId[0].id, 'cert-ey-12');

  const byGuviId = filterCertificates(CERTIFICATES, 'vBbK6395120IT69924', 'All');
  assert.equal(byGuviId.length, 1);
  assert.equal(byGuviId[0].id, 'cert-guvi-python');

  const byIeiId = filterCertificates(CERTIFICATES, '700091/TIUK/CS/00043', 'All');
  assert.equal(byIeiId.length, 1);
  assert.equal(byIeiId[0].id, 'cert-iei-membership');

  const byIssuer = filterCertificates(CERTIFICATES, 'udemy', 'All');
  assert.equal(byIssuer.length, 1);
  assert.equal(byIssuer[0].issuer, 'Udemy');
});

test('validateCertificateImageFile validates image type and size limits', () => {
  assert.equal(
    validateCertificateImageFile({ type: 'image/png', size: 1024, name: 'cert.png' }).valid,
    true
  );
  assert.equal(
    validateCertificateImageFile({ type: 'application/pdf', size: 1024, name: 'cert.pdf' })
      .valid,
    false
  );
  assert.equal(
    validateCertificateImageFile({ type: 'image/jpeg', size: 6 * 1024 * 1024, name: 'big.jpg' })
      .valid,
    false
  );
});

test('validateNewCertificateInput requires title, issuer, category, and photo', () => {
  const invalid = validateNewCertificateInput({
    title: '',
    issuer: '',
    category: 'Udemy',
    photoDataUrl: null,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.issuer);
  assert.ok(invalid.errors.photoDataUrl);

  const valid = validateNewCertificateInput({
    title: 'Data Analytics Bootcamp',
    issuer: 'GUVI',
    category: 'GUVI',
    photoDataUrl: 'data:image/png;base64,iVBORw0KGgo=',
    photoFilename: 'guvi.png',
  });
  assert.equal(valid.valid, true);
});

test('mergeCertificatesWithUploads attaches uploaded photos and prepends custom certificates', () => {
  const merged = mergeCertificatesWithUploads(
    CERTIFICATES,
    {
      'cert-udemy': { dataUrl: 'data:image/png;base64,abc', filename: 'udemy.png' },
    },
    [
      {
        id: 'custom-1',
        title: 'Custom Certificate',
        issuer: 'Coursera',
        category: 'AI & Data Analytics',
        subCategories: [],
        documentUrl: null,
        imageUrl: 'data:image/png;base64,xyz',
        imageFilename: 'coursera.png',
        isAvailable: true,
      },
    ]
  );

  assert.equal(merged.length, CERTIFICATES.length + 1);
  assert.equal(merged[0].id, 'custom-1');
  const udemy = merged.find((c) => c.id === 'cert-udemy');
  assert.equal(udemy?.imageUrl, 'data:image/png;base64,abc');
  assert.equal(udemy?.isAvailable, true);
});

test('mergeTrekkingMediaWithUploads attaches uploaded photos and Sandakphu–Phalut certificate image', () => {
  const merged = mergeTrekkingMediaWithUploads(
    TREKKING_JOURNEY.photos,
    TREKKING_JOURNEY.certificate,
    {
      'trek-photo-1': { dataUrl: 'data:image/png;base64,ridge', filename: 'ridge.png' },
      'trek-sandakphu-certificate': {
        dataUrl: 'data:image/png;base64,cert',
        filename: 'sandakphu-cert.png',
      },
    }
  );

  assert.equal(merged.photos[0].imageUrl, 'data:image/png;base64,ridge');
  assert.equal(merged.photos[0].filename, 'ridge.png');
  assert.equal(merged.photos[1].imageUrl, null);
  assert.equal(merged.certificate.imageUrl, 'data:image/png;base64,cert');
  assert.equal(merged.certificate.filename, 'sandakphu-cert.png');
});

test('validateTrekkingVideoFile validates video MIME type, extension, and size limits', () => {
  assert.equal(
    validateTrekkingVideoFile({ type: 'video/mp4', size: 1024 * 1024, name: 'IMG_8888.mp4' }).valid,
    true
  );
  assert.equal(
    validateTrekkingVideoFile({ type: '', size: 1024 * 1024, name: 'trail.mov' }).valid,
    true
  );
  assert.equal(
    validateTrekkingVideoFile({ type: 'image/png', size: 1024, name: 'photo.png' }).valid,
    false
  );
  assert.equal(
    validateTrekkingVideoFile({ type: 'video/mp4', size: 0, name: 'empty.mp4' }).valid,
    false
  );
});

test('mergeTrekkingVideosWithUploads merges attached video object URLs into gallery slots', () => {
  const merged = mergeTrekkingVideosWithUploads(TREKKING_VIDEOS, {
    'vid-8888': { objectUrl: 'blob:http://localhost:3000/123', filename: 'IMG_8888.mp4' },
  });

  assert.equal(merged[0].videoUrl, 'blob:http://localhost:3000/123');
  assert.equal(merged[0].filename, 'IMG_8888.mp4');
  assert.equal(merged[1].videoUrl, null);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    subject: 'Analytics Opportunity',
    message: 'Hello Puspendu, we would love to discuss an internship role.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoLink encodes recipient, subject, and body properly', () => {
  const href = buildMailtoLink('puspendughosh39@gmail.com', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    subject: 'Analytics Role',
    message: 'Interested in connecting.',
  });
  assert.ok(href.startsWith('mailto:puspendughosh39@gmail.com?subject=Analytics%20Role'));
  assert.ok(href.includes('Jane%20Doe'));
  assert.ok(href.includes('jane%40example.com'));
});

test('resolvePortfolioPortrait falls back to default and prioritizes uploaded portrait', () => {
  const empty = resolvePortfolioPortrait(null, null);
  assert.equal(empty.portraitUrl, null);
  assert.equal(empty.hasCustomPortrait, false);

  const withDefault = resolvePortfolioPortrait('/assets/default.jpg', null);
  assert.equal(withDefault.portraitUrl, '/assets/default.jpg');
  assert.equal(withDefault.hasCustomPortrait, false);

  const withUpload = resolvePortfolioPortrait('/assets/default.jpg', {
    dataUrl: 'data:image/png;base64,portrait',
    filename: 'puspendu.png',
  });
  assert.equal(withUpload.portraitUrl, 'data:image/png;base64,portrait');
  assert.equal(withUpload.portraitFilename, 'puspendu.png');
  assert.equal(withUpload.hasCustomPortrait, true);
});

test('validateCvFile validates CV document formats and size limits', () => {
  assert.equal(
    validateCvFile({ type: 'application/pdf', size: 512 * 1024, name: 'Puspendu_CV.pdf' }).valid,
    true
  );
  assert.equal(
    validateCvFile({ type: '', size: 1024 * 1024, name: 'Resume.docx' }).valid,
    true
  );
  assert.equal(
    validateCvFile({ type: 'image/png', size: 250 * 1024, name: 'cv.png' }).valid,
    true
  );
  assert.equal(
    validateCvFile({ type: 'video/mp4', size: 1024, name: 'video.mp4' }).valid,
    false
  );
  assert.equal(
    validateCvFile({ type: 'application/pdf', size: 0, name: 'empty.pdf' }).valid,
    false
  );
  assert.equal(
    validateCvFile({ type: 'application/pdf', size: 11 * 1024 * 1024, name: 'huge.pdf' }).valid,
    false
  );
});
