export const profile = {
  name: 'Hicham Bel Houcin',
  email: 'belhoucin.hicham@gmail.com',
  website: 'https://hicham-belhoucin.vercel.app',
  cvTarget: '/cv.pdf',
  github: 'https://github.com/Hicham-BelHoucin',
  linkedin: 'https://www.linkedin.com/in/hicham-bel-houcin/',
};

export const navItems = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Languages', 'Contact'];
export const highlights = [
  '60,000 Articles Migrated',
  'Enterprise Financial Backoffice',
  'Docker & Inwi VDC Production',
];
export const experiences = [
  {
    company: 'Disrupt',
    location: 'Casablanca, Morocco',
    role: 'Full-Stack Developer',
    dates: 'Nov 2024 – Present',
    current: true,
    bullets: [
      'Built the complete Django backend for the Valoris Management financial platform, now in production, with TOTP 2FA, JWT auth, role-based access control, and its client portal and administrative backoffice.',
      'Designed and engineered the newsroom CMS and backend architecture from scratch for L\'Opinion using NestJS, Prisma, and PostgreSQL.',
      'Architected a custom scraping and data migration pipeline with Node.js and Puppeteer to extract and transfer 60,000 historical articles and rich metadata with zero data loss.',
      'Built automated document workflows including authorized email ingestion, PDF/Excel attachment parsing, signed URLs, and production deployment on Inwi Virtual Data Center.',
    ],
  },
  {
    company: 'Freelance',
    location: 'Remote',
    role: 'Front-End Developer & WordPress Specialist',
    dates: 'Jul 2024 – Oct 2024',
    current: false,
    bullets: [
      'Engineered responsive landing pages, UX improvements, and custom donation/volunteer workflows for non-profit organizations.',
      'Led complex WordPress migrations to modern hosting environments, improving page-load performance, SEO, and mobile experience.',
    ],
  },
  {
    company: 'High Tech Vision',
    location: 'Casablanca, Morocco',
    role: 'Full-Stack Developer Intern',
    dates: 'Nov 2023 – May 2024',
    current: false,
    bullets: [
      'Contributed to the British Arab Community bilingual Arabic/English streaming platform as part of the development team.',
      'Built NestJS REST APIs with Prisma, JWT authentication, and role-based authorization, plus Next.js / Material UI administrative backoffices.',
      'Integrated Stripe recurring subscriptions and implemented HTTP range requests for video playback with watch-progress tracking.',
      'Built contributor submission and editorial approval workflows, live-stream scheduling, and support ticketing.',
    ],
  },
];
export type CaseStudy = {
  problem: string;
  ownership: string[];
  architecture: string;
  /** Path to the architecture diagram image, served from the site root. */
  diagram: string;
  diagramAlt: string;
  keyDecision: string;
  outcome: string;
};

// Section order shared by the Case Study dialog and the terminal project detail.
export const caseStudySections = [
  { key: 'problem', title: 'Problem' },
  { key: 'ownership', title: 'My ownership' },
  { key: 'architecture', title: 'Architecture' },
  { key: 'keyDecision', title: 'Key decision' },
  { key: 'outcome', title: 'Outcome' },
] as const satisfies readonly { key: keyof CaseStudy; title: string }[];

export type Project = {
  number: string;
  terminalFilename: string;
  title: string;
  caption: string;
  companyOrRole: string;
  description: string;
  caseStudy: CaseStudy;
  stack: string[];
  links: { label: string; href: string }[];
  note: string;
};

export const projects: Project[] = [
  {
    number: '01',
    terminalFilename: 'lopinion-migration.md',
    title: "L'Opinion News & 60K Article Migration",
    caption: 'DIGITAL PUBLISHING & DATA PIPELINE',
    companyOrRole: 'Disrupt · Digital Newsroom Architecture',
    description: "Designed the complete NestJS publishing backend and built a custom Puppeteer pipeline that extracted and migrated 60,000 legacy articles and metadata without an export API.",
    caseStudy: {
      problem: "L'Opinion needed a new publishing platform for its newsroom, and its 60,000 historical articles had to move with it. The previous publishing provider had no export functionality, so there was no official way to get the archive out.",
      ownership: [
        'I designed and built the backend from scratch with NestJS, Prisma and PostgreSQL.',
        'I built the newsroom CMS by customising an existing frontend template, not by designing its UI from scratch.',
        'I wrote the Node.js and Puppeteer migration pipeline and ran the 60,000-article migration.',
        'I set up the production infrastructure: Redis caching, scheduled jobs, background processing and S3-compatible uploads.',
      ],
      architecture: 'A NestJS API over PostgreSQL (through Prisma) serves both the newsroom CMS and the public article APIs. Redis provides caching, and scheduled jobs handle timed publishing, newsletter sending and advertising campaign schedules. Media and newspaper PDFs go to S3-compatible storage. A separate one-off Node.js and Puppeteer pipeline read the legacy site and loaded the archive into the new database.',
      diagram: '/diagrams/lopinion.svg',
      diagramAlt: "Architecture of the L'Opinion platform: the newsroom CMS and the public website both call a NestJS API, which serves the CMS and public APIs, runs scheduled jobs, reads and writes PostgreSQL through Prisma, caches in Redis and stores media and PDFs in S3-compatible storage. A separate one-off migration pipeline uses Node.js and Puppeteer to crawl the legacy site, which had no export API, and loads 60,000 articles with their metadata into PostgreSQL.",
      keyDecision: "With no export API, I treated the legacy public site as the source of the data. Rather than copy articles by hand or wait for the old provider, I built a Puppeteer pipeline that crawled the archive, extracted each article with its metadata, and loaded it into the new schema.",
      outcome: "All 60,000 historical articles and their metadata were migrated with zero data loss, and L'Opinion runs on the new platform at lopinion.ma.",
    },
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'Puppeteer', 'Docker'],
    links: [{ label: 'Live Site', href: 'https://www.lopinion.ma/' }],
    note: 'Supports newsroom editorial workflows, scheduled publishing, podcasts, and flipbooks',
  },
  {
    number: '02',
    terminalFilename: 'valoris-management.md',
    title: 'Valoris Management — Financial Platform',
    caption: 'ENTERPRISE FINANCIAL PLATFORM',
    companyOrRole: 'Disrupt · Enterprise Production',
    description: 'Enterprise multi-component financial management platform featuring a client portal, advisor onboarding, automated email document extraction, TOTP 2FA, and audit trails.',
    caseStudy: {
      problem: 'Valoris Management needed one platform for fund information, client administration and confidential document workflows, with security suited to financial data and documents arriving by email that had to reach the right client.',
      ownership: [
        'I built the complete Django backend, the client portal and the administrative backoffice.',
        'I handled the production deployment.',
        'The separate public-facing frontend was built by other developers, not by me.',
      ],
      architecture: "A Django backend serves the client portal, the administrative backoffice and public fund-data APIs. Authentication uses JWT sessions, TOTP two-factor authentication, role-based permissions, login throttling and audit trails. An email-ingestion workflow accepts documents from authorised senders, extracts PDF and Excel attachments and matches them to clients. Documents are stored encrypted in MinIO and served through signed URLs. It runs in Docker on Inwi's enterprise Virtual Data Center behind layered Nginx and Caddy reverse proxies, with PostgreSQL, Redis and MinIO as private services.",
      diagram: '/diagrams/valoris.svg',
      diagramAlt: 'Architecture of the Valoris Management platform: the client portal, the staff backoffice and the public website (built by other developers) reach a Django backend through a reverse proxy layer. The backend handles JWT sessions, TOTP two-factor authentication, roles and audit trails, and uses PostgreSQL, Redis and MinIO as private services that are not exposed publicly. Emails from authorised senders go to an ingestion step that extracts attachments and matches them to clients, routing unmatched documents to review. Documents are stored encrypted in MinIO and served through signed URLs.',
      keyDecision: 'For automated document intake, I limited ingestion to authorised senders and added an unmatched-document review step, so documents that cannot be matched to a client are reviewed rather than filed automatically. Documents are stored encrypted and delivered through signed URLs.',
      outcome: "The platform is deployed in production on Inwi's enterprise Virtual Data Center, with a client portal for clients and an administrative backoffice for staff.",
    },
    stack: ['Django', 'PostgreSQL', 'Redis', 'Docker', 'MinIO', 'Nginx', 'TOTP 2FA'],
    links: [],
    note: 'Deployed on Inwi Virtual Data Center with private microservices and WAF controls',
  },
  {
    number: '03',
    terminalFilename: 'efootballdb.md',
    title: 'eFootball DB — Gaming Database & Tools',
    caption: 'INDEPENDENT PRODUCTION PRODUCT',
    companyOrRole: 'Independent Creator & Developer · Live Platform',
    description: 'Independent gaming data platform featuring an interactive squad builder, player comparisons, training allocation calculators, multilingual routes, and technical SEO.',
    caseStudy: {
      problem: 'eFootball players want to look up player cards, compare them, plan training and build squads, and they find tools like these through search. I wanted to build that product myself and make its data discoverable.',
      ownership: [
        'I built and run it on my own as an independent product: frontend architecture, reusable UI components and the squad builder.',
        'I source and ingest the player and card data and keep expanding the database.',
        'I handle the technical SEO, Content Security Policy, Cloudflare configuration and deployment.',
      ],
      architecture: 'A TypeScript and React application with route-based pages for players, comparisons, squads, rankings, managers and packs, in English and Arabic. It is built on a structured player and card data set, with progression and position-rating calculations running on that data. The site is served through Cloudflare with a strict Content Security Policy.',
      diagram: '/diagrams/efootballdb.svg',
      diagramAlt: 'Architecture of eFootball DB: player and card data is sourced and ingested into a structured data set of players, cards, progression and position ratings, which feeds a TypeScript and React application with player, comparison, squad builder and ranking pages in English and Arabic. Cloudflare serves the site with a strict Content Security Policy to visitors and to search engines, which index the localised pages through hreflang links, JSON-LD and the sitemap.',
      keyDecision: 'I made every player page a crawlable, localised page with its own canonical URL, hreflang links, localised metadata, JSON-LD and sitemap entry, so search engines can index the database instead of seeing a single interactive app.',
      outcome: 'eFootball DB is live at efootballdb.info and actively developed, and search engines have started indexing it.',
    },
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Cloudflare', 'Technical SEO'],
    links: [{ label: 'Live App', href: 'https://efootballdb.info' }],
    note: 'Live independent product with comprehensive player data models and indexing',
  },
];
export const skillGroups = [
  { title: 'Backend Engineering', skills: ['NestJS', 'Django', 'Node.js', 'REST APIs', 'TOTP / 2FA', 'RBAC', 'Background Jobs'] },
  { title: 'Databases & Data', skills: ['PostgreSQL', 'Prisma', 'Redis', 'Data Migration (60k)', 'ETL Pipelines', 'Web Scraping', 'SQL'] },
  { title: 'DevOps & Infrastructure', skills: ['Docker', 'Docker Compose', 'Linux / VPS', 'Inwi VDC', 'Nginx', 'MinIO', 'GitLab CI/CD', 'Cloudflare'] },
  { title: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C', 'C++'] },
  { title: 'Frontend Development', skills: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Angular', 'Tailwind CSS', 'Material UI'] },
];
export const virtualFiles = [
  { name: 'about.md', size: '1.2 KB', desc: 'Background & engineering overview' },
  { name: 'lopinion-migration.md', size: '3.8 KB', desc: '60,000 Articles Puppeteer Migration & NestJS CMS' },
  { name: 'valoris-management.md', size: '3.4 KB', desc: 'Enterprise Financial Platform (Django, TOTP 2FA, Inwi VDC)' },
  { name: 'efootballdb.md', size: '2.4 KB', desc: 'eFootball DB Squad Builder & Analytics (efootballdb.info)' },
  { name: 'skills.json', size: '2.2 KB', desc: 'Backend, Databases, DevOps & Frontend tech stack' },
  { name: 'experience.md', size: '2.5 KB', desc: 'Career history at Disrupt, Freelance, and High Tech Vision' },
  { name: 'contact.sh', size: '0.8 KB', desc: 'Interactive communication channels & social links' },
];

export const terminalCommands = [
  'help', 'ls', 'cat', 'whoami', 'about', 'experience', 'projects', 'skills',
  'education', 'languages', 'contact', 'resume', 'classic', 'gui', 'theme', 'date', 'uname', 'pwd', 'history', 'clear'
];
export const sectionTargets = [{ label: 'Terminal', id: 'terminal' }, ...navItems.map((label) => ({ label, id: label.toLowerCase() }))];
