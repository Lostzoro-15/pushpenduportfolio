export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  school?: string;
  period?: string;
  score?: string;
  statusNote?: string;
}

export interface InternshipItem {
  id: string;
  organization: string;
  title: string;
  duration?: string;
  institution?: string;
  certificateId?: string;
  studentId?: string;
  signatories?: string;
  responsibilities: string[];
  documentUrl: string | null;
  documentFilename: string;
  isAvailable: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconKey: 'code' | 'briefcase' | 'users';
  items: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  isAcademicCoursework?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  products?: string[];
  externalUrl?: string;
  externalLabel?: string;
  imageUrl: string | null;
  documentUrl?: string | null;
  documentFilename?: string;
}

export interface ResearchItem {
  id: string;
  number: string;
  title: string;
  publisher: string;
  doi?: string;
  url?: string;
  description: string;
  documentUrl?: string | null;
  documentFilename?: string;
}

export interface CertificateTopCategory {
  id: string;
  title: string;
  filterCategory: string;
  description: string;
  iconKey: 'code' | 'award' | 'shield' | 'compass';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  subCategories: string[];
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  documentUrl: string | null;
  documentFilename?: string;
  imageUrl?: string | null;
  imageFilename?: string;
  isAvailable: boolean;
}

export interface AcademicAchievementItem {
  id: string;
  title: string;
  organization: string;
  type: 'Participation' | 'Recognition' | 'Program';
  description: string;
  imageUrl: string | null;
}

export interface KarateAchievementItem {
  id: string;
  title: string;
  rankOrResult: string;
  date?: string;
  imageUrl: string | null;
}

export interface TrekkingVideoItem {
  id: string;
  filename: string;
  title: string;
  date: string;
  location: string;
  videoUrl: string | null;
}

export interface InterestCategory {
  id: string;
  title: string;
  iconKey: 'trophy' | 'gamepad' | 'mountain' | 'camera';
  items: string[];
}

export const PORTFOLIO_PROFILE = {
  monogram: 'PG',
  fullName: 'Puspendu Ghosh',
  roleTagline: 'MBA Student | Business & Technology Enthusiast',
  heroLabel: 'MBA PORTFOLIO',
  heroTitlePrefix: 'Bridging Business, Technology &',
  heroTitleHighlight: 'Data.',
  heroIntro:
    "I'm Puspendu Ghosh — an MBA student exploring business strategy, analytics and technology-led solutions.",
  heroMeta: ['MBA', 'Business Analytics', 'AI & Technology'],
  portraitUrl: null as string | null,
  cvPdfUrl: null as string | null,
  aboutLabel: 'ABOUT ME',
  aboutHeading: 'A little about me',
  aboutDescription:
    'I am a passionate MBA student with a strong foundation in Computer Science, Artificial Intelligence and Data Analytics. I love exploring the intersection of business and technology, and I aim to build innovative solutions for a smarter future.',
  aboutPillars: [
    {
      id: 'business',
      title: 'Business Mindset',
      description: 'Interested in strategy, finance and growth.',
      iconKey: 'trending' as const,
    },
    {
      id: 'technology',
      title: 'Technology Foundation',
      description: 'Skilled in Python, Data Analytics and AI.',
      iconKey: 'cpu' as const,
    },
    {
      id: 'learning',
      title: 'Continuous Learning',
      description: 'Always eager to learn and grow.',
      iconKey: 'book' as const,
    },
  ],
  contact: {
    heading: "Let's Connect",
    description: "I'm open to opportunities, collaborations and new ideas.",
    email: 'puspendughosh39@gmail.com',
    linkedin: 'https://www.linkedin.com/in/puspendu-ghosh-11a273251/',
    github: 'https://github.com/PuspenduGitHub',
  },
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'mba-lpu',
    degree: 'MBA – Business Analytics',
    institution: 'Lovely Professional University',
    school: 'Mittal School of Business',
    period: '2026–2028',
  },
  {
    id: 'btech-tiu',
    degree: 'B.Tech – Computer Science Engineering (AI & ML)',
    institution: 'Techno India University',
    period: '2022–2026',
    score: 'CGPA: 7.54',
  },
  {
    id: 'hs-cra',
    degree: 'Higher Secondary',
    institution: 'Chakdaha Ramlal Academy',
    score: '83.4%',
  },
  {
    id: 'sec-cra',
    degree: 'Secondary Education',
    institution: 'Chakdaha Ramlal Academy',
    score: '72.57%',
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'eduskills-ai-ml',
    organization: 'AICTE – EduSkills (Supported by AWS Academy)',
    title: 'AI-ML Virtual Internship',
    duration: '10 weeks · May – July 2023',
    institution: 'Techno India University, West Bengal',
    certificateId: '4774e6a442991a604291368ae58a34d8',
    studentId: 'STU642a78c2951521680505026',
    signatories:
      'Shri Buddha Chandrasekhar (CCO, NEAT Cell, AICTE) & Dr. Satya Ranjan Biswal (CTO, EduSkills)',
    responsibilities: [
      'Completed the 10-week AI-ML Virtual Internship under the National Educational Alliance for Technology (NEAT), AICTE and EduSkills.',
      'Trained on machine learning and cloud AI foundations supported by AWS Academy.',
    ],
    documentUrl: '/assets/aistudio/PUSPENDU___GHOSH_78486_502b8659.pdf',
    documentFilename: 'PUSPENDU___GHOSH_78486_502b8659.pdf',
    isAvailable: true,
  },
  {
    id: 'internship-doc-2',
    organization: 'Second Supplied Internship Document',
    title: 'Internship Record — Pending Upload',
    responsibilities: [
      'Original certificate or internship letter has not yet been attached to the workspace assets.',
      'Organization, duration, and documented responsibilities will display automatically once uploaded.',
    ],
    documentUrl: null,
    documentFilename: 'Second_Internship_Document.pdf',
    isAvailable: false,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'technical',
    title: 'Technical Skills',
    iconKey: 'code',
    items: [
      'Python',
      'SQL',
      'Microsoft Excel',
      'Power BI',
      'Statistics',
      'Data Analysis',
      'Data Visualization',
      'Machine Learning',
      'Artificial Intelligence',
    ],
  },
  {
    id: 'business',
    title: 'Business Skills',
    iconKey: 'briefcase',
    items: [
      'Business Analytics',
      'Business Management',
      'Business Strategy',
      'Business Research',
      'Financial Management',
      'Marketing Management',
      'Analytical Thinking',
      'Problem Solving',
    ],
  },
  {
    id: 'personal',
    title: 'Personal Skills',
    iconKey: 'users',
    items: ['Communication', 'Teamwork', 'Leadership', 'Continuous Learning'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'nexi-verse',
    number: 'PROJECT 01',
    title: 'NEXI VERSE',
    category: 'Brandsell Marketing Project',
    summary:
      'A merchandise and collectibles brand focused on anime and Marvel merchandise, built end-to-end from positioning to customer engagement.',
    highlights: [
      'Brand creation and positioning',
      'Product selection and sourcing',
      'Market research and competitor analysis',
      'Pricing strategy and packaging design',
      'Marketing, sales execution, and customer engagement',
    ],
    products: ['Action Figures', 'Keychains', 'Posters'],
    tags: ['Brand Strategy', 'Market Research', 'Pricing', 'Collectibles'],
    externalUrl: 'https://www.instagram.com/nexi.verse/',
    externalLabel: 'Visit @nexi.verse on Instagram',
    imageUrl: null,
  },
  {
    id: 'smart-dustbin',
    number: 'PROJECT 02',
    title: 'SMART DUSTBIN',
    category: 'IoT | Hardware',
    summary:
      'Automated waste monitoring hardware prototype engineered with Arduino and ultrasonic distance sensing for fill-level alerts.',
    highlights: [
      'Arduino microcontroller integration',
      'Ultrasonic sensors for real-time fill-level detection',
      'Automated waste monitoring logic',
      'Threshold-based alert generation',
    ],
    tags: ['Arduino', 'Ultrasonic Sensors', 'IoT', 'Hardware'],
    imageUrl: null,
  },
  {
    id: 'iot-agri-system',
    number: 'PROJECT 03',
    title: 'IoT-BASED AGRICULTURAL SYSTEM USING AI',
    category: 'AI | IoT | Smart Agriculture',
    summary:
      'Integrated smart agriculture system unifying environmental IoT telemetry and AI models for optimized water and crop management.',
    highlights: [
      'Smart irrigation automation and crop monitoring',
      'Environmental sensor data acquisition',
      'AI algorithms for decision support',
      'IoT telemetry and water utilization optimization',
    ],
    tags: ['Smart Irrigation', 'AI Algorithms', 'IoT Telemetry'],
    imageUrl: null,
  },
  {
    id: 'ob-hr-academic',
    number: 'PROJECT 04',
    title: 'ORGANIZATIONAL BEHAVIOUR & HR ACADEMIC WORK',
    category: 'Management | HR Analytics',
    isAcademicCoursework: true,
    summary:
      'Academic coursework examining employee workload, burnout risk factors, workplace well-being, and sustainable productivity.',
    highlights: [
      'Employee workload analysis and burnout risk factor mapping',
      'Workplace well-being and sustainable productivity assessment',
      'Structured Identify–Monitor–Intervene–Recover framework',
      'Labeled strictly as academic coursework separate from industry roles',
    ],
    tags: ['Academic Coursework', 'HR Analytics', 'Well-being'],
    imageUrl: null,
  },
  {
    id: 'mrf-capital-structure',
    number: 'PROJECT 05',
    title: 'SOURCES OF FINANCE AND CAPITAL STRUCTURE OF MRF LIMITED',
    category: 'Finance | Academic Research',
    isAcademicCoursework: true,
    summary:
      'Academic financial research analyzing the sources of finance, debt-equity mix, and capital structure decisions of MRF Limited.',
    highlights: [
      'Evaluation of corporate financing mix and capital structure',
      'Financial statement analysis of MRF Limited',
      'Supporting research PDF pending upload',
    ],
    tags: ['Corporate Finance', 'Capital Structure', 'MRF Limited'],
    imageUrl: null,
    documentUrl: null,
    documentFilename: 'MRF_Capital_Structure_Research.pdf',
  },
];

export const RESEARCH_PUBLICATIONS: ResearchItem[] = [
  {
    id: 'springer-cardamom',
    number: 'PUBLICATION 01',
    title:
      'Regression Based Prediction of 1,8-Cineole Concentration in Large Indian Cardamom Using Near Infrared Spectroscopy.',
    publisher: 'Springer Nature',
    doi: '10.1007/978-3-032-14772-1_21',
    url: 'https://doi.org/10.1007/978-3-032-14772-1_21',
    description:
      'Peer-reviewed Springer Nature publication applying regression modeling to predict 1,8-cineole concentration in large Indian cardamom from near infrared spectroscopy data.',
  },
  {
    id: 'mrf-finance-paper',
    number: 'PUBLICATION 02',
    title: 'Sources of Finance and Capital Structure of MRF Limited.',
    publisher: 'Academic Finance Research',
    description:
      'Academic study investigating long-term and short-term financing sources and capital structure composition of MRF Limited. Supporting PDF pending upload.',
    documentUrl: null,
    documentFilename: 'MRF_Sources_of_Finance_Capital_Structure.pdf',
  },
];

export const CERTIFICATE_TOP_CATEGORIES: CertificateTopCategory[] = [
  {
    id: 'cs-prog',
    title: 'Computer Science & Programming',
    filterCategory: 'Computer Science',
    description: 'Core computer science, programming, and software engineering credentials.',
    iconKey: 'code',
  },
  {
    id: 'ieee-certs',
    title: 'IEEE Certifications',
    filterCategory: 'IEEE',
    description: 'Technical conference and society participation records from IEEE.',
    iconKey: 'award',
  },
  {
    id: 'karate-ach',
    title: 'Karate Achievements',
    filterCategory: 'Karate',
    description: 'Documented belt gradings and district/state championship records.',
    iconKey: 'shield',
  },
  {
    id: 'olympiad-part',
    title: 'Olympiad Participations',
    filterCategory: 'Olympiad',
    description:
      'International Math Olympiad and International English Olympiad certification records.',
    iconKey: 'compass',
  },
];

export const CERTIFICATE_FILTER_CATEGORIES = [
  'All',
  'AI & Data Analytics',
  'Programming',
  'Cloud & Machine Learning',
  'LinkedIn Marketing Labs',
  'IEEE',
  'IEI',
  'GUVI',
  'AWS Academy / Credly',
  'Udemy',
  'GeeksforGeeks',
  'PW Skills',
  'Ernst & Young',
  'Infosys Springboard',
  'Computer Science',
  'Karate',
  'Olympiad',
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-eduskills-aiml',
    title: 'AI-ML Virtual Internship (Supported by AWS Academy)',
    issuer: 'AICTE – EduSkills',
    category: 'Cloud & Machine Learning',
    subCategories: ['AI & Data Analytics', 'AWS Academy / Credly'],
    issueDate: 'May – July 2023',
    credentialId: '4774e6a442991a604291368ae58a34d8',
    documentUrl: '/assets/aistudio/PUSPENDU___GHOSH_78486_502b8659.pdf',
    documentFilename: 'PUSPENDU___GHOSH_78486_502b8659.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-udemy',
    title: 'Udemy C programming Verified certificate',
    issuer: 'Udemy',
    category: 'Udemy',
    subCategories: ['Programming', 'Computer Science'],
    credentialId: 'UC-4621382f-afbd-4da1-ab30-23da8aa9b97d',
    verificationUrl:
      'https://www.udemy.com/certificate/UC-4621382f-afbd-4da1-ab30-23da8aa9b97d/',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-gfg',
    title: 'GeeksforGeeks Course Certificate',
    issuer: 'GeeksforGeeks',
    category: 'GeeksforGeeks',
    subCategories: ['Computer Science', 'Programming'],
    credentialId: '5f0e6ad1782cfc9e459c74e7239e6302',
    verificationUrl:
      'https://media.geeksforgeeks.org/courses/certificates/5f0e6ad1782cfc9e459c74e7239e6302.pdf',
    documentUrl:
      'https://media.geeksforgeeks.org/courses/certificates/5f0e6ad1782cfc9e459c74e7239e6302.pdf',
    documentFilename: 'geeksforgeeks-5f0e6ad1782cfc9e459c74e7239e6302.pdf',
    isAvailable: false,
  },
  {
    id: 'cert-gfg-cloud-bootcamp',
    title: 'Cloud Bootcamp (Sponsored by Google for Developers)',
    issuer: 'GeeksforGeeks',
    category: 'GeeksforGeeks',
    subCategories: ['Cloud & Machine Learning', 'Computer Science'],
    issueDate: 'August – October 2023',
    documentUrl: '/assets/aistudio/ec21c23f28e092820e3e22dcd71f711c_47f89453.pdf',
    documentFilename: 'ec21c23f28e092820e3e22dcd71f711c_47f89453.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-credly-1',
    title: 'AWS Academy / Credly Badge Record I',
    issuer: 'AWS Academy / Credly',
    category: 'AWS Academy / Credly',
    subCategories: ['Cloud & Machine Learning'],
    credentialId: '82a3bb75-285e-4301-aa0c-733781f508d5',
    verificationUrl:
      'https://www.credly.com/badges/82a3bb75-285e-4301-aa0c-733781f508d5/linked_in_profile',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-credly-2',
    title: 'AWS Academy / Credly Badge Record II',
    issuer: 'AWS Academy / Credly',
    category: 'AWS Academy / Credly',
    subCategories: ['Cloud & Machine Learning'],
    credentialId: 'aa00bf9a-5d6e-4ab8-b3f2-91b3fbe9a5d0',
    verificationUrl:
      'https://www.credly.com/badges/aa00bf9a-5d6e-4ab8-b3f2-91b3fbe9a5d0/linked_in_profile',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-linkedin-1',
    title: 'LinkedIn Marketing Labs Credential I',
    issuer: 'LinkedIn Marketing Labs',
    category: 'LinkedIn Marketing Labs',
    subCategories: [],
    credentialId: '9swbtb5wxsd7',
    verificationUrl: 'https://training.marketing.linkedin.com/verify/9swbtb5wxsd7',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-linkedin-2',
    title: 'LinkedIn Marketing Labs Credential II',
    issuer: 'LinkedIn Marketing Labs',
    category: 'LinkedIn Marketing Labs',
    subCategories: [],
    credentialId: 'ehd7b3u8srmw',
    verificationUrl: 'https://training.marketing.linkedin.com/verify/ehd7b3u8srmw',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-linkedin-3',
    title: 'LinkedIn Marketing Labs Credential III',
    issuer: 'LinkedIn Marketing Labs',
    category: 'LinkedIn Marketing Labs',
    subCategories: [],
    credentialId: 'moo3jptd3p8y',
    verificationUrl: 'https://training.marketing.linkedin.com/verify/moo3jptd3p8y',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-linkedin-4',
    title: 'LinkedIn Marketing Labs Credential IV',
    issuer: 'LinkedIn Marketing Labs',
    category: 'LinkedIn Marketing Labs',
    subCategories: [],
    credentialId: '8yw6p8oveqof',
    verificationUrl: 'https://training.marketing.linkedin.com/verify/8yw6p8oveqof',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-ieee',
    title: 'IEEE International Conference Certification',
    issuer: 'IEEE',
    category: 'IEEE',
    subCategories: ['Computer Science'],
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-iei-membership',
    title: "Students' Chapter Certificate of Membership — Techno India University",
    issuer: 'The Institution of Engineers (India)',
    category: 'IEI',
    subCategories: ['Computer Science'],
    issueDate: 'Valid up to 2026',
    credentialId: '700091/TIUK/CS/00043',
    documentUrl: null,
    imageUrl: '/assets/aistudio/Screenshot_2026-12-01_011706_b24681df.png',
    imageFilename: 'Screenshot_2026-12-01_011706_b24681df.png',
    isAvailable: true,
  },
  {
    id: 'cert-guvi-python',
    title: 'PYTHON',
    issuer: 'GUVI',
    category: 'GUVI',
    subCategories: ['Programming', 'Computer Science'],
    credentialId: 'vBbK6395120IT69924',
    verificationUrl: 'https://www.guvi.in/verify-certificate?id=vBbK6395120IT69924&course=pythonEng',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-guvi-ai-for-india',
    title: 'AI For India 2.0',
    issuer: 'GUVI',
    category: 'GUVI',
    subCategories: ['AI & Data Analytics', 'Cloud & Machine Learning'],
    credentialId: '9tNw6f522p6W0431r9',
    verificationUrl: 'https://www.guvi.in/verify-certificate?id=9tNw6f522p6W0431r9&course=ai_for_in_en',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-guvi-chatgpt',
    title: 'ChatGPT for Everyone',
    issuer: 'GUVI',
    category: 'GUVI',
    subCategories: ['AI & Data Analytics'],
    credentialId: 'I0p2r87T759f926D1z',
    verificationUrl: 'https://www.guvi.in/verify-certificate?id=I0p2r87T759f926D1z&course=chatgptenglish',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-pwskills',
    title: 'PW Skills Credential Record',
    issuer: 'PW Skills',
    category: 'PW Skills',
    subCategories: ['AI & Data Analytics'],
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-ey-1',
    title: 'AI Literacy Essentials',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '12 September 2026',
    credentialId: 'G22VX1MXHFIA8',
    documentUrl: '/assets/aistudio/AI_Literacy_Essentials-certificate_84fe2277.pdf',
    documentFilename: 'AI_Literacy_Essentials-certificate_84fe2277.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-2',
    title: 'AI for Productivity',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '18 September 2026',
    credentialId: 'ZBKCLUU6W547M',
    documentUrl: '/assets/aistudio/AI_for_Productivity_-certificate_772279c5.pdf',
    documentFilename: 'AI_for_Productivity_-certificate_772279c5.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-3',
    title: 'Prompt Engineering for Study and Work',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '24 September 2026',
    credentialId: 'JR4BTDJN3EI8L',
    documentUrl: '/assets/aistudio/Prompt_Engineering_for_Study_and_Work-certificate_9d298ed0.pdf',
    documentFilename: 'Prompt_Engineering_for_Study_and_Work-certificate_9d298ed0.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-4',
    title: 'AI Creativity',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '30 September 2026',
    credentialId: 'SHC2NHSVBUZUG',
    documentUrl: '/assets/aistudio/AI_Creativity_-certificate_30007fe0.pdf',
    documentFilename: 'AI_Creativity_-certificate_30007fe0.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-5',
    title: 'AI In Spreadsheets',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '7 October 2026',
    credentialId: 'KVSPMBFGQDPLJ',
    documentUrl: '/assets/aistudio/AI_in_Spreadsheets_-certificate_20aa9c5f.pdf',
    documentFilename: 'AI_in_Spreadsheets_-certificate_20aa9c5f.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-6',
    title: 'AI Powered Cybersecurity',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '31 October 2026',
    credentialId: 'LY5W7EQ8ZFJQJ',
    documentUrl: '/assets/aistudio/AI_Powered_Cybersecurity_-certificate_62db4bcd.pdf',
    documentFilename: 'AI_Powered_Cybersecurity_-certificate_62db4bcd.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-7',
    title: 'Design Thinking & UX/UI Fundamentals',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '31 October 2026',
    credentialId: 'AZSL1RGI488WZ',
    documentUrl: '/assets/aistudio/Design_Thinking___UX_UI-certificate_c6135a82.pdf',
    documentFilename: 'Design_Thinking___UX_UI-certificate_c6135a82.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-8',
    title: 'Information & Media Literacy',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '1 November 2026',
    credentialId: 'COB24P2Y4BTQJ',
    documentUrl: '/assets/aistudio/Information___Media_Literacy-certificate_3fb9d6e8.pdf',
    documentFilename: 'Information___Media_Literacy-certificate_3fb9d6e8.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-9',
    title: 'Agentic AI',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '9 November 2026',
    credentialId: 'TWOWGYO0HEG4K',
    documentUrl: '/assets/aistudio/Agentic_AI-certificate_1026a97f.pdf',
    documentFilename: 'Agentic_AI-certificate_1026a97f.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-10',
    title: 'Entrepreneurship & Innovation',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '10 November 2026',
    credentialId: 'NI3S0Y50RVW75',
    documentUrl: '/assets/aistudio/Entrepreneurship___Innovation-certificate_2f12a31e.pdf',
    documentFilename: 'Entrepreneurship___Innovation-certificate_2f12a31e.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-11',
    title: 'Responsible AI & Ethics',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '19 November 2026',
    credentialId: 'B7YCXZ1XQKZ8O',
    documentUrl: '/assets/aistudio/Responsible_AI___Ethics-certificate_e2d559b8.pdf',
    documentFilename: 'Responsible_AI___Ethics-certificate_e2d559b8.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-ey-12',
    title: 'AI for Career Readiness',
    issuer: 'Ernst & Young Associates LLP',
    category: 'Ernst & Young',
    subCategories: ['AI & Data Analytics'],
    issueDate: '27 November 2026',
    credentialId: '6ZJOETNF8AQ8F',
    documentUrl: '/assets/aistudio/AI_for_Career_Readiness-certificate_e13f6a52.pdf',
    documentFilename: 'AI_for_Career_Readiness-certificate_e13f6a52.pdf',
    isAvailable: true,
  },
  {
    id: 'cert-infosys-digital-marketing',
    title: 'Digital Marketing Beginner',
    issuer: 'Infosys Springboard',
    category: 'Infosys Springboard',
    subCategories: [],
    issueDate: '3 August 2026',
    documentUrl: null,
    imageUrl: '/assets/aistudio/image_8a2b662f.png',
    imageFilename: 'image_8a2b662f.png',
    isAvailable: true,
  },
  {
    id: 'cert-karate-yellow-belt',
    title: 'Yellow Belt — 10th Kyu',
    issuer: 'Karate Federation · Belt Grading Certification',
    category: 'Karate',
    subCategories: [],
    issueDate: '17 June 2013',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-karate-orange-belt',
    title: 'Orange Belt — 9th Kyu',
    issuer: 'Karate Federation · Belt Grading Certification',
    category: 'Karate',
    subCategories: [],
    issueDate: '22 December 2013',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-karate-district',
    title: 'Nadia District Championship — 3rd Place',
    issuer: 'Karate Federation · District Championship',
    category: 'Karate',
    subCategories: [],
    issueDate: '7 April 2013',
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-karate-state',
    title: '13th West Bengal State Championship — Participation',
    issuer: 'Karate Federation · State Championship',
    category: 'Karate',
    subCategories: [],
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-olympiad-math',
    title: 'International Math Olympiad',
    issuer: 'Science Olympiad',
    category: 'Olympiad',
    subCategories: [],
    documentUrl: null,
    isAvailable: false,
  },
  {
    id: 'cert-olympiad-english',
    title: 'International English Olympiad',
    issuer: 'Science Olympiad',
    category: 'Olympiad',
    subCategories: [],
    documentUrl: null,
    isAvailable: false,
  },
];

export const ACADEMIC_ACHIEVEMENTS: AcademicAchievementItem[] = [
  {
    id: 'ieee-conf',
    title: 'IEEE International Conference Participation',
    organization: 'IEEE',
    type: 'Participation',
    description:
      'Documented participation in an IEEE International Conference presenting technical and research work.',
    imageUrl: null,
  },
  {
    id: 'institution-engineers',
    title: 'Institution of Engineers Recognition',
    organization: 'The Institution of Engineers (India)',
    type: 'Recognition',
    description:
      'Formal academic and technical recognition documented under the Institution of Engineers.',
    imageUrl: '/assets/aistudio/Screenshot_2026-12-01_011706_b24681df.png',
  },
  {
    id: 'webel-program',
    title: 'Webel Computer Awareness Program',
    organization: 'Webel (West Bengal Electronics Industry Development Corporation)',
    type: 'Program',
    description:
      'Completed foundational computer awareness and digital literacy training under Webel.',
    imageUrl: null,
  },
  {
    id: 'science-olympiad',
    title: 'Science Olympiad Participation & Recognition',
    organization: 'Science Olympiad',
    type: 'Participation',
    description:
      'Participated and earned documented recognition in Science Olympiad academic assessments.',
    imageUrl: null,
  },
];

export const KARATE_ACHIEVEMENTS: KarateAchievementItem[] = [
  {
    id: 'nadia-3rd',
    title: 'Nadia District Championship',
    rankOrResult: '3rd Place',
    date: '7 April 2013',
    imageUrl: null,
  },
  {
    id: 'yellow-belt',
    title: 'Yellow Belt — 10th Kyu',
    rankOrResult: 'Belt Grading Certification',
    date: '17 June 2013',
    imageUrl: null,
  },
  {
    id: 'wb-state',
    title: '13th West Bengal Championship',
    rankOrResult: 'Participation',
    imageUrl: null,
  },
  {
    id: 'orange-belt',
    title: 'Orange Belt — 9th Kyu',
    rankOrResult: 'Belt Grading Certification',
    date: '22 December 2013',
    imageUrl: null,
  },
];

export const TREKKING_JOURNEY = {
  heading: 'Beyond the Ordinary',
  title: 'Sandakphu–Phalut Circuit Trek',
  timeframe: 'February 2026',
  achievementDate: '8 February 2026',
  story:
    'Traversing the high-altitude ridge of the Sandakphu–Phalut Circuit along the Singalila trail tested endurance, adaptability, and strategic pacing in sub-zero mountain conditions.',
  highlights: [
    'Completed the Sandakphu–Phalut Circuit Trek in February 2026',
    'Documented achievement record dated 8 February 2026',
    'Original trek photographs and video logs mapped for gallery presentation',
  ],
  photos: [
    {
      id: 'trek-photo-1',
      caption: 'Sandakphu Ridge Ascent — February 2026',
      filename: 'Sandakphu_Ridge_Photo.jpg',
      imageUrl: null as string | null,
    },
    {
      id: 'trek-photo-2',
      caption: 'Phalut Circuit Trail & Mountain Horizon',
      filename: 'Phalut_Circuit_Horizon.jpg',
      imageUrl: null as string | null,
    },
    {
      id: 'trek-photo-3',
      caption: 'Summit Achievement Record — 8 February 2026',
      filename: 'Sandakphu_Achievement_8Feb2026.jpg',
      imageUrl: null as string | null,
    },
  ],
  certificate: {
    id: 'trek-sandakphu-certificate',
    title: 'Sandakphu–Phalut Circuit Certificate',
    route: 'Sandakphu–Phalut Circuit · Singalila Ridge',
    timeframe: 'February 2026',
    date: '8 February 2026',
    filename: 'Sandakphu_Phalut_Certificate.jpg',
    imageUrl: null as string | null,
  },
};

export const TREKKING_VIDEOS: TrekkingVideoItem[] = [
  {
    id: 'vid-8888',
    filename: 'IMG_8888.mp4',
    title: 'Sandakphu–Phalut Trail Footage I',
    date: 'February 2026',
    location: 'Sandakphu–Phalut Circuit',
    videoUrl: null,
  },
  {
    id: 'vid-8707',
    filename: 'IMG_8707.mp4',
    title: 'Sandakphu–Phalut Trail Footage II',
    date: 'February 2026',
    location: 'Sandakphu–Phalut Circuit',
    videoUrl: null,
  },
];

export const PERSONAL_INTERESTS: InterestCategory[] = [
  {
    id: 'sports',
    title: 'Sports',
    iconKey: 'trophy',
    items: ['Cricket', 'Football', 'Kabaddi', 'Karate'],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    iconKey: 'gamepad',
    items: ['eFootball', 'BGMI', 'Online Gaming'],
  },
  {
    id: 'adventure',
    title: 'Adventure',
    iconKey: 'mountain',
    items: ['Trekking', 'Mountain Exploration'],
  },
  {
    id: 'creative',
    title: 'Creative',
    iconKey: 'camera',
    items: ['Photography', 'Videography'],
  },
];
