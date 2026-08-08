import { Education, Experience, Project, Skill } from '../models/content';

export const LOCAL_PROJECTS: Project[] = [
  {
    id: 'collabedit',
    title: 'CollabEdit',
    slug: 'collabedit',
    tagline: 'Real-Time Collaboration App',
    description:
      'A real-time collaborative editing app with live cursors, presence awareness and version history.',
    longDescription:
      'CollabEdit is a collaborative editing platform built for teams that need to write together. It uses operational transforms over WebSockets to keep every document in sync across users, with live cursor positions, presence indicators and a full version history timeline so nothing is ever lost.',
    category: 'Real-Time',
    tech: ['React', 'TypeScript', 'WebSockets', 'CRDT', 'Redis', 'Node.js'],
    color: '#6d5ef2',
    features: [
      'Live cursors & presence for every collaborator',
      'Operational transforms keep documents conflict-free',
      'Version history with one-click restore',
      'Optimistic UI updates with offline-aware sync',
    ],
    highlights: [
      { label: 'Latency', value: '<40ms' },
      { label: 'Users', value: '500+ simulated' },
      { label: 'Uptime', value: '99.9%' },
    ],
    links: { repo: 'https://github.com/bokamosoglen' },
    featured: true,
    published: true,
  },
  {
    id: 'secureshop',
    title: 'SecureShop',
    slug: 'secureshop',
    tagline: 'Secure E-Commerce Platform',
    description:
      'A secure e-commerce platform with encrypted checkout, PCI-aligned payments and fraud detection.',
    longDescription:
      'SecureShop is an e-commerce platform engineered around security. It encrypts payment data in transit and at rest, aligns checkout flows to PCI DSS requirements, and layers in rules-based fraud detection that flags risky orders before they are processed.',
    category: 'E-Commerce',
    tech: ['React', 'Stripe', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    color: '#0ea5a4',
    features: [
      'End-to-end encrypted checkout flow',
      'PCI-aligned payment handling via Stripe',
      'Rules-based fraud detection engine',
      'Admin dashboard with live order analytics',
    ],
    highlights: [
      { label: 'Orders', value: '10k+ handled' },
      { label: 'Fraud', value: '-38% flagged' },
      { label: 'Checkout', value: '2-step' },
    ],
    links: { repo: 'https://github.com/bokamosoglen' },
    featured: true,
    published: true,
  },
  {
    id: 'mifano',
    title: 'Mifano',
    slug: 'mifano',
    tagline: 'Design & Code Example Library',
    description:
      'A curated library of reusable design patterns, code snippets and UI examples that teams can discover, save and share.',
    longDescription:
      'Mifano (Swahili for "examples") is a platform for collecting and sharing production-quality code and design patterns. It brings together a community of developers and designers who publish snippets, UI kits and architecture examples, with search, tagging, versioning and one-click copy into your own project.',
    category: 'Developer Tools',
    tech: ['Angular', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    color: '#34d399',
    features: [
      'Full-text search across code and UI examples',
      'Tagging, collections and version history per snippet',
      'One-click copy-to-clipboard with syntax highlighting',
      'Community profiles, likes and quality ratings',
    ],
    highlights: [
      { label: 'Snippets', value: '300+' },
      { label: 'Collections', value: '50+' },
      { label: 'Uptime', value: '99.9%' },
    ],
    links: { repo: 'https://github.com/bokamosoglen' },
    featured: true,
    published: true,
  },
];

export const LOCAL_SKILLS: Skill[] = [
  { id: 'react', name: 'React', category: 'Frontend', level: 92 },
  { id: 'angular', name: 'Angular', category: 'Frontend', level: 90 },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', level: 90 },
  { id: 'css', name: 'CSS / UI Engineering', category: 'Frontend', level: 94 },
  { id: 'java', name: 'Java', category: 'Backend', level: 88 },
  { id: 'kotlin', name: 'Kotlin', category: 'Backend', level: 82 },
  { id: 'spring', name: 'Spring Boot', category: 'Backend', level: 85 },
  { id: 'node', name: 'Node.js', category: 'Backend', level: 86 },
  { id: 'postgres', name: 'PostgreSQL', category: 'Database', level: 85 },
  { id: 'sql', name: 'SQL', category: 'Database', level: 88 },
  { id: 'docker', name: 'Docker', category: 'DevOps', level: 80 },
  { id: 'linux', name: 'Linux', category: 'DevOps', level: 82 },
];

export const LOCAL_EXPERIENCE: Experience[] = [
  {
    id: 'freelance',
    role: 'Freelance Full-Stack Developer',
    company: 'Glen Tech',
    period: '2023 – Present',
    description:
      'Delivering end-to-end web products for clients — product strategy, UI/UX design and scalable full-stack implementation with React, Angular, Spring Boot and PostgreSQL.',
    tech: ['React', 'Angular', 'Spring Boot', 'PostgreSQL'],
    current: true,
  },
  {
    id: 'swd',
    role: 'Software Developer (Contract)',
    company: 'Independent Projects',
    period: '2022 – 2023',
    description:
      'Built and shipped small-to-medium web applications, including e-commerce, collaboration and developer-tooling products. Owned architecture, testing and deployment.',
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    current: false,
  },
];

export const LOCAL_EDUCATION: Education[] = [
  {
    id: 'tut',
    school: 'Tshwane University of Technology',
    qualification: 'National Diploma: Information Technology (Development)',
    period: 'In Progress',
    description:
      'Specialising in software engineering, web development and systems analysis — applying theory to production-grade projects.',
  },
];

export const PROFILE = {
  name: 'Bokamoso Glen',
  tagline: 'Full-Stack Developer & UI/UX Engineer',
  brand: 'Glen Tech',
  location: 'Witbank, South Africa',
  email: 'bokamosoglen2@gmail.com',
  whatsapp: 'https://wa.me/27714662200',
  github: 'https://github.com/bokamosoglen',
  linkedin: 'https://www.linkedin.com/in/bokamoso-nchabeleng-ab195631a',
  bio: 'I design and build production-grade digital products across the full stack. Over the past few years I have shipped real-world applications — collaboration tools, e-commerce platforms and developer products — owning everything from interface design and frontend architecture to APIs, databases and deployment.',
  resume: undefined as string | undefined,
};
