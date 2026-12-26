export interface NavItem {
  id: string
  label: string
  href: string
}

export interface AvailabilityConfig {
  /** Toggle visibility of the status badge in the navigation bar */
  visible: boolean
  /** Keep this factual and easy to update as your status changes */
  label: string
  /** Optional subtle pulse dot */
  active: boolean
}

export interface VerifiedStat {
  value: string
  label: string
  context: string
}

export interface SkillCategory {
  id: string
  title: string
  subtitle: string
  accent: 'blue' | 'violet' | 'cyan'
  iconName: 'cpu' | 'sparkles' | 'database' | 'cloud' | 'layout' | 'brain'
  skills: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  featured?: boolean
  summary: string
  highlights: string[]
  architectureModules?: {
    title: string
    flow: string
    detail: string
  }[]
  stack: string[]
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  category: string
  statusLabel: string
  sceneType: 'claimsathi' | 'agrolysis'
  description: string
  challenge: string
  solution: string
  highlights: string[]
  techStack: string[]
  architectureFlow: {
    stage: string
    detail: string
  }[]
  githubUrl?: string
  liveUrl?: string
}

export interface AchievementItem {
  title: string
  event: string
  date: string
  detail: string
}

export const SITE_CONFIG = {
  brandName: 'RAHUL RATHEE',
  brandMono: 'RR.DEV',
  primaryTitle: 'Python AI Engineer | Backend Developer',
  location: 'India',
  cityLocation: 'Rohtak, India',
  resumePath: '/resume/Rahul_Rathee_Full_Stack_Developer_Resume.pdf',
  email: 'ratheerahul602@gmail.com',
  phone: '+91-7988509202',
  phoneHref: 'tel:+917988509202',
  githubUrl: 'https://github.com/rahul-rathee7',
  linkedinUrl: 'https://www.linkedin.com/in/rahul-rathee7',
  // Update this single object whenever your availability changes.
  availability: {
    visible: true,
    label: 'Backend & AI Engineering',
    active: true,
  } satisfies AvailabilityConfig,
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const HERO_CONTENT = {
  eyebrow: 'PYTHON AI ENGINEER · BACKEND DEVELOPER',
  headingLine1: 'I engineer intelligence',
  headingLine2: 'into reality.',
  name: 'RAHUL RATHEE',
  description:
    'I architect Python backend systems, event-driven data pipelines, and agentic AI applications engineered for real-world reliability.',
  primaryCta: 'Explore Selected Work',
  secondaryCta: 'Download Resume',
  specializations: [
    'Python Backend Engineering',
    'Generative AI',
    'Agentic AI',
    'Retrieval-Augmented Generation (RAG)',
    'Event-Driven Architecture',
    'Distributed Systems',
    'Backend Infrastructure',
  ],
} as const

export const ABOUT_CONTENT = {
  eyebrow: '01 / Profile',
  heading: 'Beyond Writing Code.',
  paragraphs: [
    "I'm Rahul Rathee, a Python AI Engineer and backend developer with a Computer Science background.",
    'My engineering interests lie at the intersection of backend infrastructure and artificial intelligence.',
    'During my internship at V-Patrol, I worked on event-driven synchronization systems, reliable data pipelines, cloud storage integrations and LLM-powered automation.',
    'I enjoy understanding how systems work internally — from data ingestion and processing to storage, retrieval and intelligent automation.',
    'I focus on building systems that are reliable, maintainable and useful in real-world environments.',
  ],
  interests: [
    'Event-Driven Data Pipelines',
    'Hybrid RAG & Retrieval Quality',
    'Agentic LLM Workflows',
    'Fault-Tolerant Backend Systems',
  ],
  verifiedStats: [
    {
      value: '3+',
      label: 'Full-Stack Systems Built',
      context: 'Geeta Technical Hub delivery',
    },
    {
      value: '10+',
      label: 'REST APIs Designed',
      context: 'With JWT auth & RBAC',
    },
    {
      value: '~30%',
      label: 'Query Perf. Improvement',
      context: 'MongoDB schema optimization',
    },
    {
      value: '80%',
      label: 'CI/CD Coverage Gate',
      context: 'ClaimSathi automated testing',
    },
  ] satisfies VerifiedStat[],
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'python-backend',
    title: 'Python & Backend',
    subtitle: 'APIs, concurrency, and event-driven services',
    accent: 'blue',
    iconName: 'cpu',
    skills: [
      'Python',
      'FastAPI',
      'Flask',
      'REST APIs',
      'WebSockets',
      'Server-Sent Events',
      'Microservices',
      'Event-Driven Architecture',
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    subtitle: 'Agentic workflows and hybrid RAG pipelines',
    accent: 'violet',
    iconName: 'sparkles',
    skills: [
      'LLM APIs (Groq)',
      'Agentic AI',
      'RAG',
      'Hybrid Search',
      'BM25',
      'Vector Search',
      'Re-ranking',
      'Semantic Caching',
    ],
  },
  {
    id: 'databases-messaging',
    title: 'Databases & Messaging',
    subtitle: 'Durable queues, vector stores, and streaming',
    accent: 'cyan',
    iconName: 'database',
    skills: [
      'MongoDB',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'Firebase Realtime Database',
      'SQLite',
      'Apache Kafka',
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Containerized infrastructure and CI/CD',
    accent: 'blue',
    iconName: 'cloud',
    skills: [
      'AWS EC2',
      'AWS S3',
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'CI/CD',
      'Nginx',
      'Linux',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Supporting web interfaces for AI products',
    accent: 'violet',
    iconName: 'layout',
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'ShadCN UI',
    ],
  },
  {
    id: 'ml-core-cs',
    title: 'Machine Learning & Core CS',
    subtitle: 'Applied ML models and algorithmic foundations',
    accent: 'cyan',
    iconName: 'brain',
    skills: [
      'XGBoost',
      'Feature Engineering',
      'Google Earth Engine',
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'C',
      'C++',
    ],
  },
]

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'v-patrol',
    company: 'V-PATROL',
    role: 'Backend Intern',
    period: 'June 2026 – December 2026',
    location: 'Gurugram, Haryana',
    featured: true,
    summary:
      'Engineered fault-tolerant Python backend pipelines, event-driven synchronization services, cloud object storage workflows, and conversational LLM automation.',
    architectureModules: [
      {
        title: 'Durable Event Sync',
        flow: 'Firebase RTDB → SQLite Queue → Worker Pool → MongoDB',
        detail:
          'Bounded queues, bulk writes, exponential backoff watchdog, and two-phase paging to eliminate sort-memory failures.',
      },
      {
        title: 'Object Storage Pipeline',
        flow: 'Embedded Payload → Integrity Check → AWS S3 → Presigned URLs',
        detail:
          'Migrated embedded file encoding to AWS S3 with MongoDB path tracking and controlled download access.',
      },
      {
        title: 'Real-Time Verification',
        flow: 'Cron Scheduler → FCM Push → WebSockets → Request-ID Check',
        detail:
          'Scheduled notifications and bidirectional verification flow backed by strict request-ID validation.',
      },
      {
        title: 'Agentic Automation',
        flow: 'Plain Text → Groq LLM Agent → Validated Backend Action',
        detail:
          'Replaced form-heavy data management with natural-language command execution and resilient API integrations.',
      },
    ],
    highlights: [
      'Built an event-driven data synchronization service from Firebase Realtime Database to MongoDB using a durable SQLite queue.',
      'Implemented listener auto-recovery with exponential backoff and a watchdog.',
      'Improved performance and reliability using bounded queues, worker pools and bulk writes.',
      'Resolved MongoDB sort-memory failures using two-phase paging.',
      'Migrated embedded file encoding to an AWS S3 object storage pipeline with integrity checks, MongoDB path tracking and presigned URL downloads.',
      'Developed cron-scheduled FCM push jobs and a verification flow using FCM and WebSockets with request-ID validation.',
      'Integrated third-party APIs with response storage, retry mechanisms and explicit skip-reason handling.',
      'Built a Groq LLM-powered chatbot agent that converts plain-text commands into backend actions, replacing form-based data management with conversational interaction.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'MongoDB',
      'Firebase RTDB',
      'SQLite',
      'AWS S3',
      'WebSockets',
      'FCM',
      'Groq LLM',
    ],
  },
  {
    id: 'geeta-technical-hub',
    company: 'Geeta Technical Hub',
    role: 'Full Stack Development Trainee',
    period: 'June 2025 – August 2025',
    location: 'Panipat, Haryana',
    featured: false,
    summary:
      'Delivered full-stack applications in an agile five-member team, focusing on authenticated REST APIs, database schema performance, and accessible UI systems.',
    highlights: [
      'Built 3+ full-stack applications using React.js, Next.js and MongoDB in an agile team of five.',
      'Designed 10+ REST API endpoints with JWT authentication and role-based access control.',
      'Optimized MongoDB schemas, improving query performance by approximately 30%.',
      'Created 15+ responsive and accessible UI components using ShadCN UI and Tailwind CSS.',
    ],
    stack: ['React.js', 'Next.js', 'MongoDB', 'REST APIs', 'JWT & RBAC', 'ShadCN UI', 'Tailwind CSS'],
  },
]

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'claimsathi',
    title: 'CLAIMSATHI',
    subtitle: 'AI Insurance Claim Assistant',
    category: 'RAG · Event-Driven Microservices',
    statusLabel: 'Architecture Case Study',
    sceneType: 'claimsathi',
    description:
      'An AI-powered insurance claim-readiness platform that analyzes hospital bills against policy documents using Retrieval-Augmented Generation.',
    challenge:
      'Evaluating hospital bills against dense insurance policies requires both exact lexical matching (procedure codes, exclusions) and semantic understanding, while keeping distributed processing idempotent and streaming latency low.',
    solution:
      'Engineered a hybrid retrieval RAG pipeline combining BM25 and pgvector search with re-ranking, backed by Kafka event-driven microservices, transactional outbox messaging, Redis idempotency locks, semantic caching, and Server-Sent Events streaming.',
    highlights: [
      'RAG pipeline using pgvector',
      'Hybrid retrieval using BM25 and vector search',
      'Re-ranking for better retrieval quality',
      'Cited answers referencing exact policy clauses',
      'Server-Sent Events for streaming responses',
      'Kafka-based event-driven microservices',
      'Transactional outbox and idempotent consumers',
      'Redis locks and idempotency keys',
      'Semantic caching',
      '80% test-coverage gate through GitHub Actions CI/CD',
      'Dockerized deployment behind Nginx on AWS EC2',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'FastAPI',
      'Kafka',
      'Redis',
      'pgvector',
      'Docker',
      'AWS',
    ],
    architectureFlow: [
      {
        stage: 'Ingestion & Outbox',
        detail: 'Document upload triggers transactional outbox event into Apache Kafka topics.',
      },
      {
        stage: 'Hybrid Retrieval',
        detail: 'Combines BM25 keyword precision with pgvector embeddings, followed by re-ranking.',
      },
      {
        stage: 'Caching & Locks',
        detail: 'Redis distributed locks, idempotency keys, and semantic caching prevent duplicate work.',
      },
      {
        stage: 'Cited SSE Stream',
        detail: 'FastAPI streams grounded claim-readiness analysis referencing exact policy clauses.',
      },
    ],
  },
  {
    id: 'agrolysis',
    title: 'AGROLYSIS',
    subtitle: 'Crop-Health ML from Satellite Data',
    category: 'Geospatial ML · Python API',
    statusLabel: 'ML Engineering Showcase',
    sceneType: 'agrolysis',
    description:
      'A machine-learning solution that analyzes satellite imagery to identify crop health conditions and potential agricultural stress.',
    challenge:
      'Turning raw Sentinel-2B multispectral satellite bands over user-selected farm regions into actionable, pixel-level classifications capable of distinguishing water and nitrogen stress.',
    solution:
      'Built a geospatial processing backend in Flask connected to Google Earth Engine that computes five vegetation indices (NDVI, EVI, MSAVI, GNDVI, NDRE) and runs pixel-wise XGBoost classification across four crop-health classes.',
    highlights: [
      'Sentinel-2B multispectral imagery',
      'Pixel-level crop health assessment',
      'NDVI, EVI, MSAVI, GNDVI and NDRE vegetation indices',
      'XGBoost pixel-wise classification',
      'Four crop-health classes',
      'Detection of potential water and nitrogen stress',
      'Flask REST API',
      'Interactive React-based ROI selection',
    ],
    techStack: ['Flask', 'XGBoost', 'Google Earth Engine', 'React.js'],
    architectureFlow: [
      {
        stage: 'ROI Selection',
        detail: 'Interactive React map lets users define polygonal farm boundaries for analysis.',
      },
      {
        stage: 'Spectral Extraction',
        detail: 'Google Earth Engine fetches Sentinel-2B bands and computes NDVI, EVI, MSAVI, GNDVI, NDRE.',
      },
      {
        stage: 'XGBoost Inference',
        detail: 'Pixel-wise classifier assigns four crop-health classes and flags water/nitrogen stress.',
      },
      {
        stage: 'Flask REST API',
        detail: 'Serves structured spatial health diagnostics back to the interactive client.',
      },
    ],
  },
]

export const EDUCATION_INFO = {
  institution: 'Geeta University',
  degree: 'B.Tech in Computer Science & Engineering',
  period: 'August 2022 – May 2026',
  location: 'Panipat, Haryana',
}

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    title: '2nd Place — Competitive Typing',
    event: 'YUGANTRAN Techfest',
    date: 'February 2024',
    detail: 'Secured 2nd place in a university-level competitive typing event at YUGANTRAN Techfest.',
  },
  {
    title: 'Event Coordinator — HACKFORGE Hackathon',
    event: 'Geeta University',
    date: 'May 2025',
    detail: 'Event Coordinator for HACKFORGE Hackathon, managing logistics for 100+ participants.',
  },
]

export const CONTACT_CONTENT = {
  headingLine1: 'Have an Interesting Problem?',
  headingLine2: "Let's Engineer a Solution.",
  description:
    "I'm interested in backend engineering, AI-powered applications and building systems that create meaningful impact. Have an idea, opportunity or interesting technical challenge? Let's connect.",
}
