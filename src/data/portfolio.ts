/**
 * Central portfolio data — Sachin Vijayakumar (Mobile App Developer, Flutter).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Sachin Vijayakumar',
  displayName: 'Sachin Vijayakumar',
  firstName: 'SACHIN',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SACHIN ORIGINAL',
  role: 'Mobile App Developer',
  tagline: ['Mobile App Developer', 'Flutter • Dart', 'Firebase'],
  intro:
    'A Mobile App Developer building cross-platform Android & iOS applications with Flutter and Dart — from UI/UX and Firebase integration to app build and release. Completed internship on a real-time project in Salem, Tamil Nadu.',
  location: 'Salem, Tamil Nadu',
  email: 'sachinvijayakumar05@gmail.com',
  phone: '7806871177',
  links: {
    linkedin: 'https://linkedin.com/in/sachinvijayakumar',
    github: 'https://github.com/sachinvijayakumarV',
  },
  resumePdf: '/assets/Sachinvijayakumar_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Sachin Vijayakumar',
  },
  interests: ['App Deployment', 'UI/UX Design', 'Firebase & Real-time Apps'],
};

export const education = [
  {
    school: 'Knowledge Institute of Technology (KIOT)',
    place: 'Salem',
    degree: 'B.Tech — Computer Science and Business Systems (CSBS)',
    period: '2022 – 2026',
    score: '78%',
  },
  {
    school: 'SRK Matric Higher Secondary School',
    place: 'Salem',
    degree: 'HSC',
    period: '2021 – 2022',
    score: '63.5%',
  },
  {
    school: 'Sri Vidya Mandir Senior Secondary School',
    place: 'Salem',
    degree: 'SSLC',
    period: '2019 – 2020',
    score: '52.5%',
  },
];

export type Experience = {
  company: string;
  role?: string;
  place?: string;
  period?: string;
  status?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: 'INOVEXglobal Solution',
    status: 'Currently Working',
    points: [
      'Involved in application development and client delivery work, building and maintaining cross-platform mobile features with Flutter and Dart.',
      'Integrates real-time backend services and REST APIs through Firebase and related tools as part of client projects.',
    ],
  },
  {
    company: 'Future Focus Learning Hub',
    role: 'Flutter Developer Intern',
    place: 'Salem, TN',
    period: '2025 – Completed',
    points: [
      'Developed and maintained mobile app features using Flutter and Dart, enhancing UI performance and user experience on a real-time project.',
      'Integrated Firebase for secure authentication and real-time data handling.',
      'Supported testing and debugging efforts, reducing crashes and bugs.',
    ],
  },
  {
    company: 'Dev Technology',
    role: 'Java Full Stack Trainee',
    place: 'Remote',
    period: '2024',
    points: [
      'Hands-on Java — OOP, exceptions and collections.',
      'Explored back-end development with Spring Boot and REST APIs.',
      'Covered basics of HTML, CSS and JavaScript.',
    ],
  },
  {
    company: 'EMGlitz Technologies',
    role: 'Web Development Intern',
    place: 'Remote',
    period: '2023',
    points: [
      'Crafted user-friendly, mobile-responsive web pages using HTML and CSS.',
      'Applied best practices in layout, positioning and styling across screen sizes.',
    ],
  },
  {
    company: 'Oracle Cloud',
    role: 'Oracle Cloud Trainee — 6 Months',
    place: 'Remote',
    period: '6 Months',
    points: [
      'Oracle Fusion HCM — Core HR, Workforce Structure, Absence Management and employee lifecycle.',
      'Oracle OIC — inbound/outbound integrations with REST/SOAP, data mapping, scheduling and monitoring.',
      'Oracle Fusion SCM — Inventory Management, Procurement and Order Management.',
      'Oracle Fusion FIN — General Ledger (GL), Accounts Payable (AP) and Accounts Receivable (AR).',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'iot-overload-indicator',
    title: 'IoT Weight Overload Indicator',
    year: '2024',
    genre: 'IoT • Safety • Real-time Alerts',
    logline: 'A smart IoT solution for real-time vehicle load monitoring with instant overload alerts.',
    stack: ['IoT', 'Embedded', 'Real-time Monitoring'],
    build: [
      'Developed a smart IoT-based solution for real-time vehicle load monitoring that automatically detects overloads and sends instant alerts.',
      'Designed for regulatory compliance, road safety and reduced maintenance costs.',
    ],
    features: [
      'Real-time vehicle load monitoring',
      'Automatic overload detection',
      'Instant alert notifications',
      'Built for compliance & road safety',
    ],
    metrics: [
      { value: 'Real-time', label: 'load monitoring & alerts' },
      { value: '3-in-1', label: 'safety, compliance & lower maintenance' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'shield',
  },
  {
    id: 'roomance-booking-app',
    title: 'RooMance – Room Booking App',
    year: '2025',
    genre: 'Mobile • Flutter • Firebase',
    logline: 'A room booking mobile app with modern responsive UI, animations and real-time booking data.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore'],
    build: [
      'Built a room booking mobile app with a modern, responsive UI featuring animations, image carousels and smooth page transitions.',
      'Integrated Firebase Authentication and a real-time database to manage user login and booking data securely — end-to-end mobile development with real-time data integration.',
    ],
    features: [
      'Modern responsive UI with animations',
      'Image carousels & smooth page transitions',
      'Firebase Authentication for secure login',
      'Real-time database for booking data',
      'Form validation & navigation',
    ],
    metrics: [
      { value: '2-in-1', label: 'Android & iOS from one codebase' },
      { value: 'Real-time', label: 'auth + booking data via Firebase' },
      { value: '100%', label: 'concept-to-release delivery' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'karuvix-store',
    title: 'KARUVIX – Powertools Store',
    year: '2026',
    genre: 'Concept • E-commerce • Flutter',
    logline: 'A powertools storefront concept for our family shop — drills, grinders and spares, from catalog to order.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore'],
    build: [
      'Designed an e-commerce concept for KARUVIX, our family powertools brand — a product catalog for drills, grinders and spares with search, categories and a simple order flow.',
      'Planned around Firebase Auth and Firestore for real-time stock and orders, keeping checkout simple with cart, order booking and call/WhatsApp enquiry.',
    ],
    features: [
      'Drills, grinders & spares catalog',
      'Search & categories',
      'Cart & order booking',
      'Call / WhatsApp enquiry',
      'Firebase real-time stock (planned)',
    ],
    metrics: [
      { value: '3-in-1', label: 'catalog, cart & orders' },
      { value: '2-in-1', label: 'Android & iOS, one codebase' },
      { value: 'Concept', label: 'for our family shop' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'tenants',
  },
  {
    id: 'oxro-customer-app',
    title: 'OXRO Customer App',
    year: '2026',
    genre: 'Food Delivery ? Customer App',
    logline: 'A food delivery application that helps customers discover restaurants, browse food categories, explore menus, place orders and make payments.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'REST APIs'],
    build: [
      'Built customer-facing food delivery flows with restaurant discovery, food category browsing, menu listings and cart management.',
      'Integrated order placement and payment workflows for the customer application.',
    ],
    features: [
      'Restaurant discovery',
      'Food category browsing',
      'Menu and product listings',
      'Cart management',
      'Order placement',
      'Payment integration',
      'Customer-facing application interface',
    ],
    metrics: [
      { value: 'Real-time', label: 'restaurant, menu & order data' },
      { value: '5', label: 'core flows: discover, browse, cart, order, pay' },
    ],
    palette: { from: '#1c1003', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'oxro-delivery-partner-app',
    title: 'OXRO Delivery Partner App',
    year: '2026',
    genre: 'Delivery ? Operations ? Order Management',
    logline: 'A delivery partner application that supports delivery operations and order management.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'REST APIs'],
    build: [
      'Built delivery partner interface and order management workflows with rider-related functionality and order status updates.',
    ],
    features: [
      'Delivery partner interface',
      'Order management',
      'Delivery workflow',
      'Rider-related functionality',
      'Order status updates',
    ],
    metrics: [
      { value: '3-in-1', label: 'partner app, orders, delivery workflow' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
  {
    id: 'freelance-logistics',
    title: 'Client Logistics App',
    year: '2025',
    genre: 'Mobile ? Logistics ? Real-time',
    logline: 'Freelance client logistics application covering shipment tracking and rider coordination.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'REST APIs'],
    build: [
      'Built freelance client logistics features with real-time shipment state handling and rider-facing screens.',
    ],
    features: [
      'Shipment tracking UI',
      'Rider coordination workflow',
      'Real-time status updates',
    ],
    metrics: [
      { value: 'Real-time', label: 'shipment & rider updates' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'freelance-field-service',
    title: 'Client Field Service App',
    year: '2025',
    genre: 'Mobile ? Field Service',
    logline: 'Freelance client field service application for on-site service workflows.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'REST APIs'],
    build: [
      'Built field service workflows with job scheduling, checklist capture and customer updates.',
    ],
    features: [
      'Service job scheduling',
      'Field checklist capture',
      'Customer status updates',
    ],
    metrics: [
      { value: '3-in-1', label: 'jobs, checklist, updates' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'freelance-realtime-app',
    title: 'Client Real-Time App',
    year: '2025',
    genre: 'Mobile ? Real-time ? Comms',
    logline: 'Freelance client real-time application with live data sync and messaging flows.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'REST APIs'],
    build: [
      'Built real-time messaging and live data features for a freelance client application.',
    ],
    features: [
      'Real-time messaging',
      'Live data sync',
      'Presence handling',
    ],
    metrics: [
      { value: 'Real-time', label: 'messaging & data sync' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
];

export const aiWorkflow = {
  title: 'AI-Assisted Development',
  summary: 'AI tools used as assistants while keeping full technical ownership of the implementation.',
  activities: [
    { tool: 'AI Code Assistant', activity: 'Code generation', detail: 'Generated boilerplate, widgets and tests to accelerate feature implementation.' },
    { tool: 'AI Code Assistant', activity: 'Code understanding', detail: 'Explained unfamiliar modules and patterns before making changes.' },
    { tool: 'AI Code Assistant', activity: 'Feature implementation', detail: 'Scaffolded screens, components and flows, then reviewed and adapted.' },
    { tool: 'AI Code Assistant', activity: 'Debugging and troubleshooting', detail: 'Analyzed errors and proposed fixes that were validated before merging.' },
    { tool: 'AI Code Assistant', activity: 'UI development', detail: 'Generated UI structure and styling variants that were implemented and tuned.' },
    { tool: 'AI Code Assistant', activity: 'Code optimization', detail: 'Suggested refactors reviewed by the developer before adoption.' },
  ],
};

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'realtime-intern',
    title: 'Real-time Project Intern',
    org: 'Future Focus Learning Hub',
    detail: 'Completed internship as a Flutter Developer on a live real-time project — UI performance, Firebase auth and crash-free releases.',
    laurel: 'Completed',
  },
  {
    id: 'roomance-app',
    title: 'RooMance App Shipped',
    org: 'Flutter • Firebase',
    detail: 'Designed and delivered a full room booking app from concept to release with real-time data.',
    laurel: 'Concept to Release',
  },
  {
    id: 'iot-build',
    title: 'IoT Safety Build',
    org: 'Smart Monitoring',
    detail: 'Built an IoT overload indicator for vehicle safety, compliance and lower maintenance costs.',
    laurel: 'Hardware + App',
  },
  {
    id: 'three-internships',
    title: '3 Internships + Oracle',
    org: 'Flutter • Java • Web • Oracle',
    detail: 'Future Focus (Flutter, 2025), Dev Technology (Java Full Stack, 2024), EMGlitz (Web, 2023) + Oracle Cloud Trainee (6 months).',
    laurel: 'Consistent Builder',
  },
  {
    id: 'oracle-trainee',
    title: 'Oracle Cloud Trainee',
    org: 'Fusion HCM • OIC • SCM • FIN',
    detail: '6-month training in Oracle Fusion apps — HR processes, REST/SOAP integrations, supply chain and financials.',
    laurel: 'Enterprise Cloud',
  },
  {
    id: 'karuvix-concept',
    title: 'KARUVIX Store Concept',
    org: 'Family Business',
    detail: 'Designed a powertools e-commerce concept — drills, grinders and spares with cart and WhatsApp ordering.',
    laurel: 'Family Brand',
  },
];

export type Certification = { issuer: string; name: string; link: string };

const linkedinUrl = 'https://linkedin.com/in/sachinvijayakumar';

export const certifications: Certification[] = [
  { issuer: 'Livewire', name: 'Flutter Development & Java Programming', link: linkedinUrl },
  { issuer: 'Great Learning', name: 'Java Programming', link: linkedinUrl },
  { issuer: 'Scaler Academy', name: 'Java Collection Frameworks', link: linkedinUrl },
  { issuer: 'Credentia', name: 'Oracle Fusion HCM (Human Capital Management)', link: linkedinUrl },
  { issuer: 'Credentia', name: 'Oracle Cloud Integration (OIC)', link: linkedinUrl },
  { issuer: 'Credentia', name: 'Oracle Fusion SCM (Supply Chain Management)', link: linkedinUrl },
  { issuer: 'Credentia', name: 'Oracle Fusion Financials (FIN)', link: linkedinUrl },
];

export type SkillLevel = 'Familiar With' | 'Working Knowledge' | 'Hands-on Experience' | 'Practical Experience';

export type Skill = { name: string; mono: string; note?: string; level?: SkillLevel };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Dart is the primary language',
    skills: [
      { name: 'Dart', mono: 'Da', note: 'Primary', level: 'Practical Experience' },
      { name: 'Java', mono: 'Jv', level: 'Hands-on Experience' },
      { name: 'C', mono: 'C' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    subtitle: 'Cross-platform apps',
    skills: [
      { name: 'Flutter', mono: 'Fl', level: 'Hands-on Experience' },
      { name: 'Android', mono: 'An' },
      { name: 'iOS', mono: 'iO' },
      { name: 'UI/UX Design', mono: 'Ux' },
      { name: 'State Management', mono: 'Sm' },
      { name: 'Navigation', mono: 'Nv' },
    ],
  },
  {
    id: 'backend',
    title: 'Back-End & Database',
    subtitle: 'Real-time data',
    skills: [
      { name: 'Firebase Firestore', mono: 'Fs', level: 'Hands-on Experience' },
      { name: 'Firebase Auth', mono: 'Fa', level: 'Hands-on Experience' },
      { name: 'Supabase', mono: 'Sb' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Spring Boot', mono: 'Sb' },
    ],
  },
  {
    id: 'oracle',
    title: 'Oracle Cloud',
    subtitle: 'Fusion apps & integrations',
    skills: [
      { name: 'Oracle HCM', mono: 'Hc' },
      { name: 'Oracle OIC', mono: 'Oi' },
      { name: 'Oracle SCM', mono: 'Sc' },
      { name: 'Oracle FIN', mono: 'Fn' },
    ],
  },
  {
    id: 'infra',
    title: 'Deploy & Tools',
    subtitle: 'Shipping apps',
    skills: [
      { name: 'Android Build & Release', mono: 'Ab' },
      { name: 'Android Studio', mono: 'As' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'Git', mono: 'Gt', note: 'basic', level: 'Familiar With' },
      { name: 'Figma', mono: 'Fg' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'OOP', mono: 'Oo' },
      { name: 'Collections', mono: 'Co' },
      { name: 'Exceptions', mono: 'Ex' },
      { name: 'Form Validation', mono: 'Fv' },
      { name: 'Custom Widgets', mono: 'Cw' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'App Deployment', mono: 'Ad' },
      { name: 'UI/UX Design', mono: 'Ud' },
      { name: 'Real-time Apps', mono: 'Rt' },
    ],
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    subtitle: 'LLM assistants as development tools',
    skills: [
      { name: 'AI Code Assistant', mono: 'Ai', level: 'Working Knowledge', note: 'Dev assistant' },
      { name: 'AI Feature Scaffolding', mono: 'Af', level: 'Hands-on Experience', note: 'Assist' },
      { name: 'AI Debugging Help', mono: 'Adg', level: 'Hands-on Experience', note: 'Assist' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Dart: ['RooMance – Room Booking App', 'Flutter Developer Intern'],
  Java: ['Dev Technology — Java Full Stack', 'Livewire & Great Learning certs'],
  C: ['Programming foundations'],
  HTML: ['EMGlitz Web Development', 'Dev Technology training'],
  CSS: ['EMGlitz Web Development', 'Responsive web pages'],
  Flutter: ['RooMance – Room Booking App', 'KARUVIX store concept', 'Future Focus Learning Hub'],
  Android: ['Android app build & release', 'RooMance app'],
  iOS: ['Cross-platform — Android & iOS'],
  'UI/UX Design': ['RooMance modern responsive UI', 'Figma'],
  'State Management': ['RooMance app'],
  Navigation: ['RooMance smooth page transitions'],
  'Firebase Firestore': ['RooMance real-time database'],
  'Firebase Auth': ['RooMance secure login'],
  Supabase: ['Hands-on backend — real-time database & auth'],
  MongoDB: ['Hands-on backend — database & data modeling'],
  'REST APIs': ['Spring Boot & REST API training', 'Firebase integration'],
  'Spring Boot': ['Dev Technology — back-end training'],
  'Android Build & Release': ['App deployment'],
  'Android Studio': ['Daily driver IDE'],
  'VS Code': ['Daily driver IDE'],
  Git: ['Version control (basic)'],
  Figma: ['UI/UX design'],
  OOP: ['Dev Technology — Java OOP'],
  Collections: ['Great Learning Java Collections'],
  Exceptions: ['Dev Technology — Java training'],
  'Form Validation': ['RooMance app'],
  'Custom Widgets': ['RooMance app'],
  'App Deployment': ['Android build & release', 'Firebase Hosting/Config'],
  'Real-time Apps': ['RooMance', 'IoT Overload Indicator'],
  'Oracle HCM': ['Oracle Cloud Trainee — Core HR, Workforce Structure, Absence Management'],
  'Oracle OIC': ['Oracle Cloud Trainee — REST/SOAP integrations, mapping, scheduling'],
  'Oracle SCM': ['Oracle Cloud Trainee — Inventory, Procurement, Order Management'],
  'Oracle FIN': ['Oracle Cloud Trainee — GL, AP, AR'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The School Days',
    period: '2019 – 2022',
    synopsis: 'School years in Salem — SSLC and HSC foundations before engineering.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'SSLC at Sri Vidya Mandir Senior Secondary School — 52.5%.',
        tags: ['SSLC', '2019–2020'],
        runtime: '52.5%',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'The Step Up',
        description: 'HSC at SRK Matric Higher Secondary School — 63.5%.',
        tags: ['HSC', '2021–2022'],
        runtime: '63.5%',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Engineering',
    period: '2022 – 2026',
    synopsis: 'B.E. Computer Science and Business Systems at Knowledge Institute of Technology, Salem.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'B.E. Computer Science and Business Systems at KIOT, Salem — 78% up to 7th semester.',
        tags: ['B.E.', 'CSBS', '78%'],
        runtime: '2022 – 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: '2023 – 2025',
    synopsis: 'Three internships plus 6-month Oracle Cloud training — web, Java, Flutter and Fusion apps.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Web Start',
        description: 'Web Development intern at EMGlitz Technologies — responsive pages with HTML & CSS.',
        tags: ['HTML', 'CSS', 'Responsive'],
        runtime: '2023',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Java Arc',
        description: 'Java Full Stack trainee at Dev Technology — OOP, Spring Boot, REST APIs and web basics.',
        tags: ['Java', 'Spring Boot', 'REST'],
        runtime: '2024',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'The Flutter Leap',
        description: 'Flutter Developer intern at Future Focus Learning Hub — completed real-time project, Firebase auth and crash-free releases.',
        tags: ['Flutter', 'Dart', 'Firebase'],
        runtime: '2025 – Completed',
        palette: crimson,
      },
      {
        code: 'S03 E04',
        title: 'The Cloud Arc',
        description: 'Oracle Cloud Trainee (6 months) — Fusion HCM, OIC integrations, SCM and Financials.',
        tags: ['Oracle', 'HCM', 'OIC', 'SCM', 'FIN'],
        runtime: '6 Months',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2024 – 2025',
    synopsis: 'Three Originals — an IoT safety device, a room booking app and the KARUVIX powertools storefront.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The IoT Builder',
        description: 'IoT Weight Overload Indicator — real-time load monitoring with instant overload alerts.',
        tags: ['IoT', 'Safety', 'Alerts'],
        runtime: '2024',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'The App Builder',
        description: 'RooMance — room booking app with animations, carousels, Firebase auth and real-time booking data.',
        tags: ['Flutter', 'Firebase', 'Real-time'],
        runtime: '2025',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'The Storefront',
        description: 'KARUVIX — Powertools e-commerce concept for our family shop: drills, grinders, spares.',
        tags: ['Flutter', 'E-commerce', 'Concept'],
        runtime: '2026',
        palette: crimson,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'From intern to full-time Mobile App Developer — open to roles at ₹3.5–4 LPA.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Exploring advanced app deployment, deeper UI/UX and Firebase-powered real-time apps. Tamil & English.',
        tags: ['Deployment', 'UI/UX', 'Firebase'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary stack', title: 'Flutter', detail: 'Cross-platform Android & iOS • Dart', palette: ocean },
  { label: 'The IoT Original', title: 'Overload Alert', detail: 'Real-time load monitoring', palette: amber },
  { label: 'The Mobile Original', title: 'RooMance App', detail: 'Booking app • Firebase real-time', palette: crimson },
  { label: 'Family brand', title: 'KARUVIX', detail: 'Powertools store • concept', palette: violet },
  { label: 'Now doing', title: 'Flutter Intern', detail: 'Future Focus • real-time project', palette: violet },
  { label: 'Academic run', title: '78% at KIOT', detail: 'B.E. CSBS • up to 7th sem', palette: jade },
  { label: 'Real-time data', title: 'Firebase + Supabase', detail: 'Auth • Firestore • MongoDB', palette: ocean },
  { label: 'Back-end base', title: 'Java + Spring', detail: 'OOP • REST APIs', palette: amber },
  { label: 'Enterprise cloud', title: 'Oracle Trainee', detail: 'HCM • OIC • SCM • FIN • 6 mo', palette: violet },
  { label: 'The web start', title: 'HTML + CSS', detail: 'EMGlitz • responsive pages', palette: jade },
  { label: 'Current focus', title: 'App Release', detail: 'Build • deploy • UI/UX', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSBS',
    lines: ['Knowledge Institute of Technology, Salem', '2022 – 2026'],
    chips: ['78%'],
  },
  {
    kicker: 'Skills',
    title: 'Flutter first.',
    lines: ['Dart, Java, C · HTML, CSS', 'Flutter, Firebase Auth, Firestore · Supabase, MongoDB · REST APIs · Git, Figma', 'Oracle Fusion HCM · OIC · SCM · FIN'],
    chips: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'Oracle'],
  },
  {
    kicker: 'Experience',
    title: 'Internships + Oracle',
    lines: ['Flutter Developer Intern · Future Focus Learning Hub · 2025 – Completed', 'Java Full Stack · Dev Technology · 2024', 'Web Development · EMGlitz · 2023', 'Oracle Cloud Trainee · 6 Months'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['IoT Overload Indicator — real-time alerts for safety', 'RooMance — room booking app with Firebase real-time data', 'KARUVIX — powertools storefront concept for our family shop'],
  },
  {
    kicker: 'Highlights',
    title: 'Top Moments',
    lines: ['Real-time project intern — Future Focus', 'RooMance shipped concept to release', 'KARUVIX store concept for the family brand'],
  },
  {
    kicker: 'Certified',
    title: '7 Certifications',
    lines: ['Livewire · Great Learning · Scaler Academy', 'Flutter · Java · Collections Frameworks', 'Credentia — Oracle HCM · OIC · SCM · FIN'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['App Deployment · UI/UX Design · Real-time Apps'],
  },
];

export type ProfileId = 'sachin' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'experience' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sachin',
    name: 'Sachin',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'experience', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  experience: { nav: 'Experience', card: 'Experience', meta: `${experience.length} roles`, palette: amber },
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
