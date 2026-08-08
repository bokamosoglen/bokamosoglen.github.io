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
    id: 'devpulse',
    title: 'DevPulse',
    slug: 'devpulse',
    tagline: 'DevOps Monitoring Dashboard',
    description:
      'A real-time DevOps monitoring dashboard with live metrics, incident alerts and automated deployments.',
    longDescription:
      'DevPulse gives engineering teams a single pane of glass over their infrastructure. It streams live CPU, memory and request metrics, raises incident alerts the moment thresholds break, and wires into CI pipelines to trigger automated deployments and rollbacks.',
    category: 'DevOps',
    tech: ['React', 'Go', 'Grafana', 'Prometheus', 'Kubernetes', 'Docker'],
    color: '#34d399',
    features: [
      'Live metrics streaming from multiple clusters',
      'Anomaly-based incident alerting with paging',
      'CI integration for automated deploys & rollbacks',
      'Multi-environment topology map',
    ],
    highlights: [
      { label: 'Services', value: '120 monitored' },
      { label: 'MTTA', value: '9 min' },
      { label: 'Deploys', value: 'Auto' },
    ],
    links: { repo: 'https://github.com/bokamosoglen' },
    featured: true,
    published: true,
  },
];

export const LOCAL_SKILLS: Skill[] = [
  { id: 'react', name: 'React', category: 'Frontend', level: 90 },
  { id: 'angular', name: 'Angular', category: 'Frontend', level: 85 },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', level: 88 },
  { id: 'css', name: 'CSS / UI Engineering', category: 'Frontend', level: 92 },
  { id: 'java', name: 'Java', category: 'Backend', level: 85 },
  { id: 'kotlin', name: 'Kotlin', category: 'Backend', level: 80 },
  { id: 'spring', name: 'Spring Boot', category: 'Backend', level: 80 },
  { id: 'node', name: 'Node.js', category: 'Backend', level: 82 },
  { id: 'postgres', name: 'PostgreSQL', category: 'Database', level: 80 },
  { id: 'sql', name: 'SQL', category: 'Database', level: 85 },
  { id: 'docker', name: 'Docker', category: 'DevOps', level: 75 },
  { id: 'linux', name: 'Linux', category: 'DevOps', level: 78 },
];

export const LOCAL_EXPERIENCE: Experience[] = [
  {
    id: 'freelance',
    role: 'Freelance Full-Stack Developer',
    company: 'Glen Tech',
    period: 'Present',
    description:
      'Designing and building web applications for clients — from product UI/UX through to scalable backend systems.',
    tech: ['React', 'Angular', 'Spring Boot', 'PostgreSQL'],
    current: true,
  },
];

export const LOCAL_EDUCATION: Education[] = [
  {
    id: 'tut',
    school: 'Tshwane University of Technology',
    qualification: 'Information Technology (Development)',
    period: 'In Progress',
    description:
      'Specialising in software development, web engineering and systems analysis.',
  },
];

export const PROFILE = {
  name: 'Bokamoso Glen',
  tagline: 'Full-Stack Developer & UI/UX Designer',
  brand: 'Glen Tech',
  location: 'Witbank, South Africa',
  email: 'bokamosoglen2@gmail.com',
  whatsapp: 'https://wa.me/27714662200',
  github: 'https://github.com/bokamosoglen',
  linkedin: 'https://www.linkedin.com/in/bokamoso-nchabeleng-ab195631a',
  bio: 'I design and build digital products that feel effortless and work beautifully. My work spans the full stack — from pixel-perfect interfaces to the databases and APIs behind them.',
  resume: undefined as string | undefined,
};
