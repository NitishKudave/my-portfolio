export type ProjectCategory = "Web Systems" | "AI & Cloud" | "Mobile & Research";

export interface ProjectSchematic {
  kind: "router" | "sync" | "pipeline" | "storefront" | "audio" | "vault" | "telemetry" | "timing";
  layers: string[];
  metricLabel: string;
  metricValue: string;
}

export interface ProjectSpec {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  tech: string[];
  summary: string;
  architecture: string[];
  github?: string;
  live?: string;
  schematic: ProjectSchematic;
}

export interface CapabilitySpec {
  id: string;
  name: string;
  layer: "Backend" | "Frontend & Mobile" | "Data" | "Cloud & Ops";
  focus: string;
  detail: string;
  projectIds: string[];
}

export interface ExperienceSpec {
  index: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current: boolean;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export const PROFILE = {
  name: "Nitish Mohan Kudave",
  shortName: "Nitish Kudave",
  monogram: "NK",
  role: "Full Stack Developer",
  location: "Pune, India",
  email: "nitishkudave111@gmail.com",
  phone: "+91 9970034911",
  github: "https://github.com/NitishKudave",
  linkedin: "https://linkedin.com/in/nitish-kudave-674a7b113",
  cvPath: "/cv.pdf",
} as const;

export const STATS = [
  { figure: "03+", label: "Years Production Delivery" },
  { figure: "1,000+", label: "Active Users Served" },
  { figure: "08", label: "Flagship Systems Shipped" },
  { figure: "99.9%", label: "API Uptime Standard" },
] as const;

export const PRACTICE_LENSES = [
  {
    id: "overview",
    label: "Overview",
    headline: "Full-stack engineer bridging Python/Django backends with TypeScript & Flutter clients.",
    paragraphs: [
      "Based in Pune with over 3 years of experience shipping production web platforms, REST backends, and cross-platform mobile applications.",
      "My work pairs Python, Django REST Framework, and PostgreSQL on the server with React, Next.js, TypeScript, and Flutter on the interface—deployed through Docker, CI/CD, AWS, and Vercel.",
    ],
  },
  {
    id: "hiring",
    label: "Track Record",
    headline: "From early Django research platforms to live multi-vertical commercial deployments.",
    paragraphs: [
      "Currently Web Developer at Raygain Technologies, following 2+ years as a Python Developer at Globe Minds Technologies building hardened Django platforms for 1,000+ active users.",
      "Experienced owning full product lifecycles—schema design, RBAC security, API reliability, responsive UI architecture, and automated cloud deployment.",
    ],
  },
  {
    id: "craft",
    label: "Engineering Ethos",
    headline: "Predictable API contracts, minimal surface bloat, and security-by-default.",
    paragraphs: [
      "I favor clean modular contracts, strict authentication (OAuth 2.0, RBAC, CSRF and input hardening), and measurable UI speed over fragile complexity.",
      "Whether architecting a B2B export storefront, an ASHA community health hub, or an AWS Bedrock voice gatekeeper, every layer stays maintainable.",
    ],
  },
] as const;

export const PROJECTS: ProjectSpec[] = [
  {
    id: "orbinex",
    number: "01",
    title: "OrbinexGlobal Travel Platform",
    subtitle: "Multi-Vertical Booking Engine",
    category: "Web Systems",
    year: "2025",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    summary:
      "End-to-end travel booking platform unifying flights, hotels, buses, curated holiday itineraries, Umrah packages, visa workflows, and concierge requests.",
    architecture: [
      "Multi-vertical booking flows architected cleanly in Next.js App Router and TypeScript",
      "Modular search filters, itinerary builder & concierge request state flows",
      "Edge-cached production hosting with fast page transitions on Vercel",
    ],
    github: "https://github.com/NitishKudave/orbinex-global-travel",
    live: "https://orbinex-global-travel.vercel.app",
    schematic: {
      kind: "router",
      layers: ["App Router", "Booking State", "Flights · Hotels · Visas", "Vercel Edge"],
      metricLabel: "Verticals",
      metricValue: "06 Unified Flows",
    },
  },
  {
    id: "oneasha",
    number: "02",
    title: "OneASHA Healthcare Platform",
    subtitle: "Community Health Field Coordination",
    category: "Web Systems",
    year: "2025",
    tech: ["TypeScript", "Next.js", "React", "Vercel"],
    summary:
      "Unified healthcare portal built for ASHA field workers to coordinate patient visits, maternal check-ins, and structured community care reporting.",
    architecture: [
      "Role-tailored field workflow views optimized for mobile and tablet ergonomics",
      "Structured maternal care and follow-up check-in logs with clear hierarchy",
      "Accessible, low-friction UI engineered with TypeScript and Next.js",
    ],
    github: "https://github.com/NitishKudave/oneasha",
    live: "https://oneasha.vercel.app",
    schematic: {
      kind: "sync",
      layers: ["Field Mobile UI", "Visit Check-In", "Maternal Registry", "Care Reporting"],
      metricLabel: "Primary Focus",
      metricValue: "Field Usability",
    },
  },
  {
    id: "ring-concierge",
    number: "03",
    title: "Ring Concierge AI",
    subtitle: "Amazon Developer Hackathon 2026",
    category: "AI & Cloud",
    year: "2026",
    tech: ["AWS Bedrock", "Alexa+", "Ring API", "Cloud AI"],
    summary:
      "Autonomous smart-home ambient gatekeeper connecting Ring doorbells, Alexa+ voice conversations, and AWS Bedrock reasoning to triage doorway visitors.",
    architecture: [
      "Event-driven doorway detection pipeline routed into AWS Bedrock reasoning",
      "Alexa+ conversational voice handoff governed by home policy rules",
      "Low-latency visitor screening and automated contextual responses",
    ],
    github: "https://github.com/NitishKudave/ring-concierge-ai",
    schematic: {
      kind: "pipeline",
      layers: ["Ring Event", "Alexa+ Voice", "AWS Bedrock", "Policy Gate"],
      metricLabel: "Runtime",
      metricValue: "Real-time AI Triage",
    },
  },
  {
    id: "indian-export",
    number: "04",
    title: "Indian Export B2B Platform",
    subtitle: "Next.js + Django Agricultural Trade",
    category: "Web Systems",
    year: "2025",
    tech: ["Next.js", "Django", "TypeScript", "Admin Panel"],
    summary:
      "B2B agricultural export catalog and trade backend for OrbinexGlobal pairing a Next.js storefront with Django REST APIs and an internal operations console.",
    architecture: [
      "Decoupled Next.js B2B storefront backed by structured Django REST endpoints",
      "Dedicated administrative console for product catalog and buyer inquiries",
      "Structured export specifications and compliance documentation views",
    ],
    github: "https://github.com/NitishKudave/indian-export-b2b",
    live: "https://indian-export-b2b.vercel.app",
    schematic: {
      kind: "storefront",
      layers: ["Next.js Catalog", "Django REST API", "Buyer Inquiry Queue", "Admin Console"],
      metricLabel: "Architecture",
      metricValue: "Decoupled SSR + DRF",
    },
  },
  {
    id: "rajnify",
    number: "05",
    title: "RajNify Music Streaming App",
    subtitle: "Cross-Platform Flutter Audio Client",
    category: "Mobile & Research",
    year: "2024",
    tech: ["Flutter", "Firebase", "REST APIs"],
    summary:
      "Cross-platform music streaming application featuring persistent background playback, offline audio caching, and real-time catalog search.",
    architecture: [
      "Native background audio service with lock-screen media controls",
      "Local offline storage caching for saved playlists and tracks",
      "Firebase user sync paired with low-latency REST catalog queries",
    ],
    github: "https://github.com/NitishKudave/RajNify-App",
    schematic: {
      kind: "audio",
      layers: ["Flutter Client", "Background Audio", "Local Cache", "Firebase Sync"],
      metricLabel: "Platform",
      metricValue: "Android & iOS",
    },
  },
  {
    id: "icmr-nitvar",
    number: "06",
    title: "ICMR NITVAR Institutional Website",
    subtitle: "Hardened CMS & Research Portal",
    category: "Mobile & Research",
    year: "2023",
    tech: ["Django", "PostgreSQL", "Bootstrap"],
    summary:
      "Institutional portal built for medical research teams with custom content workflows, strict role-based access control (RBAC), and security hardening.",
    architecture: [
      "Granular multi-role RBAC permission model across editorial and research staff",
      "Normalized PostgreSQL schema backed by audit-ready Django administration",
      "Hardened authentication, CSRF enforcement, and strict input validation",
    ],
    schematic: {
      kind: "vault",
      layers: ["RBAC Auth", "Django CMS", "Audit Trails", "PostgreSQL"],
      metricLabel: "Compliance",
      metricValue: "Hardened RBAC",
    },
  },
  {
    id: "amr-study",
    number: "07",
    title: "AMR Study Portal",
    subtitle: "Realtime Research Telemetry Platform",
    category: "AI & Cloud",
    year: "2023",
    tech: ["React.js", "Firebase", "Firestore", "Cloud Functions"],
    summary:
      "Interactive clinical study portal for Antimicrobial Resistance research with OAuth 2.0 login, live Firestore synchronization, and serverless validation triggers.",
    architecture: [
      "Federated OAuth 2.0 sign-in paired with per-role Firestore rules",
      "Real-time multi-site study telemetry listeners across research teams",
      "Google Cloud Functions validating ingested study records automatically",
    ],
    schematic: {
      kind: "telemetry",
      layers: ["OAuth 2.0", "React Telemetry", "Firestore Sync", "Cloud Functions"],
      metricLabel: "Sync Model",
      metricValue: "Live Multi-Site",
    },
  },
  {
    id: "iat-platform",
    number: "08",
    title: "IAT Behavioral Assessment Engine",
    subtitle: "Millisecond-Precision Timing Platform",
    category: "Mobile & Research",
    year: "2022",
    tech: ["Django", "PostgreSQL", "Render"],
    summary:
      "Behavioral psychology testing platform engineered for millisecond-accurate reaction latency capture, authenticated cohorts, and 99.9% API availability.",
    architecture: [
      "High-resolution client stimulus timer synchronized cleanly to Django REST",
      "Transactional PostgreSQL storage guaranteeing zero lost trial telemetry",
      "Production Render deployment with continuous endpoint health checks",
    ],
    schematic: {
      kind: "timing",
      layers: ["Stimulus Timer", "Django REST API", "Trial Ledger", "PostgreSQL"],
      metricLabel: "Precision",
      metricValue: "Millisecond Sync",
    },
  },
];

export const EXPERIENCES: ExperienceSpec[] = [
  {
    index: "01",
    role: "Web Developer",
    company: "Raygain Technologies",
    period: "June 2023 — Present",
    location: "Pune / Hybrid",
    current: true,
    summary:
      "Architecting and shipping full-stack web platforms and cross-platform mobile apps with Python/Django, React.js, Next.js, and Flutter, backed by automated AWS and Render deployments.",
    deliverables: [
      "Full-stack web and API systems spanning Django REST backends and Next.js / React interfaces",
      "Cross-platform Flutter mobile applications wired to live cloud and REST endpoints",
      "Automated CI/CD build pipelines and reliable production hosting on AWS & Render",
    ],
    stack: ["Python", "Django", "React.js", "Next.js", "Flutter", "AWS", "CI/CD"],
  },
  {
    index: "02",
    role: "Python Developer",
    company: "Globe Minds Technologies",
    period: "May 2021 — June 2023",
    location: "Pune, India",
    current: false,
    summary:
      "Built and scaled multiple production Django applications serving 1,000+ active users, focusing on institutional security hardening, RBAC, and structured data visualization.",
    deliverables: [
      "Engineered Django & PostgreSQL platforms serving over 1,000 concurrent institutional users",
      "Implemented strict role-based access control, CSRF defense, and API hardening",
      "Designed analytical views and administrative workflow dashboards for research teams",
    ],
    stack: ["Python", "Django", "PostgreSQL", "RBAC Security", "Data Visualization"],
  },
  {
    index: "03",
    role: "Python Developer Intern",
    company: "Sagveek Technologies",
    period: "May 2020 — April 2021",
    location: "Pune, India",
    current: false,
    summary:
      "Completed six months of intensive engineering training followed by a six-month production internship building core Python backend services and web tooling.",
    deliverables: [
      "Structured backend service development in Python and relational SQL storage",
      "Assisted web module delivery, debugging workflows, and data modeling",
    ],
    stack: ["Python", "Backend Services", "SQL", "Web Tooling"],
  },
];

export const CAPABILITIES: CapabilitySpec[] = [
  {
    id: "python",
    name: "Python",
    layer: "Backend",
    focus: "Core Systems & Automation",
    detail: "Production APIs, structured data workflows, security-hardened scripts, and backend services.",
    projectIds: ["indian-export", "icmr-nitvar", "iat-platform"],
  },
  {
    id: "django",
    name: "Django & DRF",
    layer: "Backend",
    focus: "REST & Institutional CMS",
    detail: "Custom RBAC permissions, ORM query optimization, CMS engines, and rock-solid REST contracts.",
    projectIds: ["indian-export", "icmr-nitvar", "iat-platform"],
  },
  {
    id: "auth",
    name: "REST APIs & Security",
    layer: "Backend",
    focus: "OAuth 2.0 · RBAC · JWT",
    detail: "Access-control layers, input sanitization, CSRF protection, and high-uptime API architecture.",
    projectIds: ["icmr-nitvar", "amr-study", "iat-platform"],
  },
  {
    id: "nextjs",
    name: "React.js & Next.js",
    layer: "Frontend & Mobile",
    focus: "App Router & TypeScript",
    detail: "TypeScript SSR architectures, modular interactive interfaces, and sub-second page rendering.",
    projectIds: ["orbinex", "oneasha", "indian-export", "amr-study"],
  },
  {
    id: "flutter",
    name: "Flutter",
    layer: "Frontend & Mobile",
    focus: "Android & iOS Clients",
    detail: "Cross-platform mobile apps with background audio playback, local caching, and real-time sync.",
    projectIds: ["rajnify"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS & Motion",
    layer: "Frontend & Mobile",
    focus: "Editorial Design Systems",
    detail: "Precise layout grids, token-driven theming, and GPU-smooth Framer Motion micro-interactions.",
    projectIds: ["orbinex", "oneasha", "indian-export"],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    layer: "Data",
    focus: "Relational Integrity",
    detail: "Normalized schemas, transactional trial telemetry storage, indexing, and production backups.",
    projectIds: ["icmr-nitvar", "iat-platform"],
  },
  {
    id: "firebase",
    name: "MySQL & Firebase",
    layer: "Data",
    focus: "SQL & Realtime Listeners",
    detail: "Firestore real-time synchronization, Google Cloud Functions, and hybrid relational data stores.",
    projectIds: ["amr-study", "rajnify"],
  },
  {
    id: "aws",
    name: "AWS & Bedrock",
    layer: "Cloud & Ops",
    focus: "Cloud & AI Infrastructure",
    detail: "AWS hosting workflows paired with Bedrock generative reasoning pipelines and smart-home APIs.",
    projectIds: ["ring-concierge"],
  },
  {
    id: "devops",
    name: "Docker, Vercel & CI/CD",
    layer: "Cloud & Ops",
    focus: "Automated Delivery",
    detail: "Reproducible builds, GitHub Actions, edge deployments on Vercel/Render, and Linux operations.",
    projectIds: ["orbinex", "oneasha", "indian-export", "iat-platform"],
  },
];
