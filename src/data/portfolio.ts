export type ProjectCategory = "Web Apps" | "Cloud & IoT" | "Mobile & Research";

export interface ProjectSpec {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  tech: string[];
  summary: string;
  highlights: string[];
  previewKind:
    | "booking"
    | "healthcare"
    | "smarthome"
    | "export"
    | "music"
    | "cms"
    | "study"
    | "assessment";
  github?: string;
  live?: string;
}

export interface CapabilitySpec {
  id: string;
  name: string;
  group: "Backend" | "Frontend & Mobile" | "Databases" | "Cloud & DevOps";
  role: string;
  detail: string;
  projectIds: string[];
}

export interface ExperienceSpec {
  role: string;
  company: string;
  period: string;
  location: string;
  current: boolean;
  summary: string;
  points: string[];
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
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 1000, suffix: "+", label: "Users Served" },
  { value: 8, suffix: "", label: "Shipped Projects" },
  { value: 99.9, suffix: "%", label: "API Uptime", decimals: 1 },
] as const;

export const ABOUT_TABS = [
  {
    id: "overview",
    label: "Overview",
    title: "Building reliable web platforms and mobile apps from database to UI.",
    paragraphs: [
      "I am a Full Stack Developer based in Pune with over 3 years of hands-on experience building production web applications, REST APIs, and cross-platform mobile apps.",
      "My core stack pairs Python, Django REST Framework, and PostgreSQL on the backend with React, Next.js, TypeScript, and Flutter on the frontend, deployed via Docker, CI/CD, AWS, and Vercel.",
    ],
  },
  {
    id: "experience",
    label: "Background",
    title: "From research systems in Django to multi-vertical production apps.",
    paragraphs: [
      "Currently working as a Web Developer at Raygain Technologies, following over 2 years as a Python Developer at Globe Minds Technologies supporting platforms used by more than 1,000 people.",
      "I handle full product delivery end to end, covering schema modeling, authentication and RBAC, responsive frontend architecture, performance tuning, and automated deployment.",
    ],
  },
  {
    id: "approach",
    label: "Approach",
    title: "Clean API contracts, strong security basics, and fast interfaces.",
    paragraphs: [
      "I keep architectures straightforward and maintainable: typed API responses, strict access control, CSRF and input validation, and clean state management.",
      "Every screen is tested across desktop and mobile so products feel responsive, stable, and easy to use in real-world conditions.",
    ],
  },
] as const;

export const PROJECTS: ProjectSpec[] = [
  {
    id: "orbinex",
    title: "OrbinexGlobal Travel",
    subtitle: "Multi-vertical booking web app",
    category: "Web Apps",
    year: "2025",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    summary:
      "Full travel booking platform covering flights, hotels, buses, holiday itineraries, Umrah packages, visa workflows, and concierge requests.",
    highlights: [
      "Structured multi-vertical booking routes built with Next.js App Router and TypeScript",
      "Modular search filters, package browsing, and inquiry flows for fast navigation",
      "Production edge deployment hosted on Vercel with responsive mobile layouts",
    ],
    previewKind: "booking",
    github: "https://github.com/NitishKudave/orbinex-global-travel",
    live: "https://orbinex-global-travel.vercel.app",
  },
  {
    id: "oneasha",
    title: "OneASHA Healthcare",
    subtitle: "Community health coordination portal",
    category: "Web Apps",
    year: "2025",
    tech: ["TypeScript", "Next.js", "React", "Vercel"],
    summary:
      "Unified portal helping ASHA field workers track patient visits, maternal health follow-ups, and community care reporting from mobile or tablet.",
    highlights: [
      "Clear field-ready workflows tailored for quick updates on small screens",
      "Organized patient tracking and maternal check-in record views",
      "Accessible component structure deployed cleanly on Vercel",
    ],
    previewKind: "healthcare",
    github: "https://github.com/NitishKudave/oneasha",
    live: "https://oneasha.vercel.app",
  },
  {
    id: "ring-concierge",
    title: "Ring Concierge",
    subtitle: "Amazon Developer Hackathon 2026",
    category: "Cloud & IoT",
    year: "2026",
    tech: ["AWS Bedrock", "Alexa+", "Ring API", "Serverless"],
    summary:
      "Smart-home doorway assistant connecting Ring doorbells, Alexa+ voice conversations, and AWS Bedrock to screen visitors and automate home responses.",
    highlights: [
      "Event-driven doorway pipeline powered by AWS Bedrock and serverless cloud hooks",
      "Alexa+ voice handoff guided by configurable household response rules",
      "Built for fast, dependable smart-home visitor screening",
    ],
    previewKind: "smarthome",
    github: "https://github.com/NitishKudave/ring-concierge-ai",
  },
  {
    id: "indian-export",
    title: "Indian Export B2B",
    subtitle: "Agricultural trade catalog and backend",
    category: "Web Apps",
    year: "2025",
    tech: ["Next.js", "Django", "TypeScript", "Admin Panel"],
    summary:
      "B2B agricultural export platform for OrbinexGlobal combining a fast Next.js catalog storefront with Django REST APIs and an internal operations console.",
    highlights: [
      "Decoupled Next.js storefront wired cleanly to Django REST Framework endpoints",
      "Admin console for managing product catalogs, trade specifications, and buyer inquiries",
      "Structured compliance and export documentation presentation",
    ],
    previewKind: "export",
    github: "https://github.com/NitishKudave/indian-export-b2b",
    live: "https://indian-export-b2b.vercel.app",
  },
  {
    id: "rajnify",
    title: "RajNify Music App",
    subtitle: "Cross-platform Flutter audio player",
    category: "Mobile & Research",
    year: "2024",
    tech: ["Flutter", "Firebase", "REST APIs"],
    summary:
      "Cross-platform music streaming mobile app with persistent background playback, offline caching, lock-screen media controls, and instant search.",
    highlights: [
      "Background audio service supporting lock-screen and notification controls",
      "Offline playlist caching for smooth playback on unstable connections",
      "Firebase user sync paired with REST catalog search",
    ],
    previewKind: "music",
    github: "https://github.com/NitishKudave/RajNify-App",
  },
  {
    id: "icmr-nitvar",
    title: "ICMR NITVAR Portal",
    subtitle: "Institutional CMS and research site",
    category: "Mobile & Research",
    year: "2023",
    tech: ["Django", "PostgreSQL", "Bootstrap"],
    summary:
      "Institutional web platform featuring a custom CMS, role-based access control (RBAC), and a structured dashboard for research and editorial teams.",
    highlights: [
      "Multi-role RBAC permission layer separating admin, editor, and researcher access",
      "Normalized PostgreSQL database backing audit-friendly Django workflows",
      "Hardened login flows, CSRF protection, and strict server-side input validation",
    ],
    previewKind: "cms",
  },
  {
    id: "amr-study",
    title: "AMR Study Portal",
    subtitle: "Realtime clinical research platform",
    category: "Cloud & IoT",
    year: "2023",
    tech: ["React.js", "Firebase", "Firestore", "Cloud Functions"],
    summary:
      "Interactive portal for Antimicrobial Resistance research with OAuth 2.0 sign-in, live Firestore syncing across study sites, and serverless validation.",
    highlights: [
      "Federated OAuth 2.0 authentication with granular per-role access rules",
      "Live Firestore listeners keeping multi-site research data synchronized",
      "Google Cloud Functions validating incoming records automatically",
    ],
    previewKind: "study",
  },
  {
    id: "iat-platform",
    title: "IAT Assessment Engine",
    subtitle: "High-precision research testing app",
    category: "Mobile & Research",
    year: "2022",
    tech: ["Django", "PostgreSQL", "Render"],
    summary:
      "Behavioral psychology testing platform built for millisecond-accurate reaction timing capture, cohort authentication, and reliable backend storage.",
    highlights: [
      "Millisecond client-side stimulus timing synced directly to Django REST APIs",
      "Transactional PostgreSQL storage protecting trial integrity across sessions",
      "Hosted on Render with automated health monitoring and 99.9% uptime",
    ],
    previewKind: "assessment",
  },
];

export const EXPERIENCES: ExperienceSpec[] = [
  {
    role: "Web Developer",
    company: "Raygain Technologies",
    period: "June 2023 - Present",
    location: "Pune, India",
    current: true,
    summary:
      "Building and deploying full-stack web platforms and cross-platform mobile apps with Python/Django, React.js, Next.js, and Flutter on AWS and Render.",
    points: [
      "Deliver full-stack features spanning Django REST backends and Next.js / React frontends",
      "Build cross-platform Flutter apps connected to cloud storage and live REST endpoints",
      "Manage automated CI/CD deployments and production hosting across AWS and Render",
    ],
    stack: ["Python", "Django", "React.js", "Next.js", "Flutter", "AWS", "CI/CD"],
  },
  {
    role: "Python Developer",
    company: "Globe Minds Technologies",
    period: "May 2021 - June 2023",
    location: "Pune, India",
    current: false,
    summary:
      "Developed and maintained Django web platforms serving 1,000+ active users with a strong focus on security hardening, RBAC, and reporting views.",
    points: [
      "Shipped Django and PostgreSQL platforms used by over 1,000 institutional users",
      "Implemented role-based access control, CSRF defenses, and endpoint hardening",
      "Built administrative dashboards and data visualization views for research staff",
    ],
    stack: ["Python", "Django", "PostgreSQL", "RBAC", "Data Views"],
  },
  {
    role: "Python Developer Intern",
    company: "Sagveek Technologies",
    period: "May 2020 - April 2021",
    location: "Pune, India",
    current: false,
    summary:
      "Completed 6 months of focused backend training followed by a 6-month internship shipping Python backend services and web tooling.",
    points: [
      "Built foundational Python backend modules and relational SQL data models",
      "Supported web feature delivery, testing workflows, and bug resolution",
    ],
    stack: ["Python", "SQL", "Backend Services", "Web Development"],
  },
];

export const CAPABILITIES: CapabilitySpec[] = [
  {
    id: "python",
    name: "Python",
    group: "Backend",
    role: "Core Backend & Automation",
    detail: "Production services, clean scripts, data processing, and secure backend logic.",
    projectIds: ["indian-export", "icmr-nitvar", "iat-platform"],
  },
  {
    id: "django",
    name: "Django & DRF",
    group: "Backend",
    role: "Web & REST APIs",
    detail: "Custom RBAC permissions, ORM tuning, CMS engines, and dependable REST endpoints.",
    projectIds: ["indian-export", "icmr-nitvar", "iat-platform"],
  },
  {
    id: "security",
    name: "Auth & Security",
    group: "Backend",
    role: "OAuth 2.0 · RBAC · JWT",
    detail: "Role-based access control, CSRF defense, input sanitization, and session hardening.",
    projectIds: ["icmr-nitvar", "amr-study", "iat-platform"],
  },
  {
    id: "nextjs",
    name: "React & Next.js",
    group: "Frontend & Mobile",
    role: "TypeScript & App Router",
    detail: "Fast SSR web apps, modular component architecture, and responsive layouts.",
    projectIds: ["orbinex", "oneasha", "indian-export", "amr-study"],
  },
  {
    id: "flutter",
    name: "Flutter",
    group: "Frontend & Mobile",
    role: "Android & iOS",
    detail: "Cross-platform mobile apps with background audio, offline cache, and state sync.",
    projectIds: ["rajnify"],
  },
  {
    id: "tailwind",
    name: "Tailwind & Motion",
    group: "Frontend & Mobile",
    role: "UI Systems & Animation",
    detail: "Themeable component systems, smooth 3D card depth, and fluid transitions.",
    projectIds: ["orbinex", "oneasha", "indian-export"],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    group: "Databases",
    role: "Relational Storage",
    detail: "Normalized schemas, indexing, transactional integrity, and reliable backups.",
    projectIds: ["icmr-nitvar", "iat-platform"],
  },
  {
    id: "firebase",
    name: "MySQL & Firebase",
    group: "Databases",
    role: "SQL & Realtime Sync",
    detail: "Firestore live listeners, Google Cloud Functions, and hybrid SQL workflows.",
    projectIds: ["amr-study", "rajnify"],
  },
  {
    id: "aws",
    name: "AWS & Bedrock",
    group: "Cloud & DevOps",
    role: "Cloud Infrastructure",
    detail: "EC2, S3, serverless workflows, and AWS Bedrock event-driven integrations.",
    projectIds: ["ring-concierge"],
  },
  {
    id: "devops",
    name: "Docker & CI/CD",
    group: "Cloud & DevOps",
    role: "Automated Delivery",
    detail: "Container builds, GitHub Actions, Vercel, Render, and Linux server ops.",
    projectIds: ["orbinex", "oneasha", "indian-export", "iat-platform"],
  },
];
