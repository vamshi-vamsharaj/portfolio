import type {
  AchievementItem,
  AdditionalProject,
  CapabilityCard,
  ContactEntry,
  DisciplinePillar,
  EducationEntry,
  ExperienceEntry,
  NavLink,
  Project,
  ProofMetric,
  SkillTab,
  TechChip,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export const PROFILE = {
  name: "Vamshi Shyamala",
  initials: "VS",
  role: "AI Engineer & Full-Stack Developer",
  location: "Hyderabad, India",
  availability: "Open to AI Engineer & Full-Stack roles",
  email: "vamshivamsharaj123@gmail.com",
  phone: "+91 9014056478",
  phoneDisplay: "+91 90140 56478",
  github: "https://github.com/vamshi-vamsharaj",
  linkedin: "https://linkedin.com/in/vamshi-shyamala",
  leetcode: "https://leetcode.com/u/Vamshi_vamsharaj",
  summary:
    "AI Engineer and Full-Stack Developer with production experience shipping Agentic AI workflows, RAG pipelines, custom MCP servers, and serverless microservices alongside scalable Next.js, TypeScript, and FastAPI web applications.",
};

export const HERO_METRICS: ProofMetric[] = [
  {
    value: "~60%",
    label: "Fewer Redundant API Calls",
    context: "Semantic Search MCP + Qdrant cache",
  },
  {
    value: "5s → 1s",
    label: "Repeat-Query Latency",
    context: "Vector semantic caching over HTTP",
  },
  {
    value: "4",
    label: "Production Microservices",
    context: "Docker, Bun.js, Express, AWS Lambda",
  },
  {
    value: "300+",
    label: "LeetCode DSA Solved",
    context: "Algorithms & data structures",
  },
];

export const HERO_MODE_PREVIEWS = {
  ai: {
    label: "AI Systems",
    headline: "Agentic Workflows, RAG & MCP Infrastructure",
    items: [
      {
        title: "Semantic Search MCP Server",
        meta: "2 custom MCP tools · Qdrant cache · ~60% fewer calls",
      },
      {
        title: "CouncilGPT Legal AI",
        meta: "Agentic workflows · RAG pipelines · FastAPI + Next.js",
      },
      {
        title: "Medhas Academy Voice AI",
        meta: "LiveKit WebRTC · Gemini Live · Evidence-backed scorecards",
      },
    ],
    chips: [
      { label: "Agentic AI", highlight: true },
      { label: "RAG Pipelines", highlight: true },
      { label: "MCP Servers", highlight: true },
      { label: "Qdrant", highlight: false },
      { label: "sqlite-vec", highlight: false },
      { label: "Gemini Live", highlight: false },
    ] satisfies TechChip[],
  },
  fullstack: {
    label: "Full-Stack",
    headline: "Production Web Apps, APIs & Cloud Microservices",
    items: [
      {
        title: "4 Serverless Microservices",
        meta: "Express.js · Bun.js · Docker · AWS Lambda & API Gateway",
      },
      {
        title: "Real-Time Streaming & Auth",
        meta: "WebSockets · SSE · LiveKit · JWT & Better Auth",
      },
      {
        title: "Typed End-to-End Delivery",
        meta: "Next.js 15/16 · TypeScript · FastAPI · PostgreSQL · MongoDB",
      },
    ],
    chips: [
      { label: "Next.js", highlight: true },
      { label: "TypeScript", highlight: true },
      { label: "FastAPI", highlight: true },
      { label: "PostgreSQL", highlight: false },
      { label: "Node.js", highlight: false },
      { label: "Docker & AWS", highlight: false },
    ] satisfies TechChip[],
  },
};

export const DISCIPLINE_PILLARS: DisciplinePillar[] = [
  {
    id: "ai",
    eyebrow: "01 · AI Engineering",
    title: "Intelligent Systems Built for Production",
    summary:
      "Designing reliable LLM products beyond prompt wrappers — combining structured retrieval, vector caching, tool-calling protocols, and real-time voice/streaming UX.",
    highlights: [
      "Agentic AI workflows and multi-agent LLM orchestration",
      "RAG pipelines with incremental ingestion and vector search",
      "Custom MCP servers with Qdrant semantic caching over HTTP",
      "Real-time AI voice & streaming via LiveKit, Gemini Live, and SSE",
    ],
    stack: [
      "RAG Pipelines",
      "MCP Servers",
      "Agentic AI",
      "Qdrant",
      "sqlite-vec",
      "Embeddings",
      "LiveKit",
    ],
  },
  {
    id: "fullstack",
    eyebrow: "02 · Full-Stack Engineering",
    title: "Scalable Web Platforms End-to-End",
    summary:
      "Owning architecture from PostgreSQL and MongoDB schemas to serverless microservices and accessible, high-craft React and Next.js interfaces.",
    highlights: [
      "Next.js, React, and TypeScript apps with Radix UI & shadcn/ui",
      "High-throughput Python (FastAPI), Node.js, Express.js, and Bun.js APIs",
      "PostgreSQL, MongoDB, Supabase, JWT/OAuth, WebSockets & SSE",
      "Containerized microservices deployed on Docker, AWS Lambda & GCP",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Docker & AWS",
    ],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    date: "June 2026 – Nov 2026",
    role: "AI Developer Intern",
    company: "SreeMedhas Software Technologies",
    location: "Hyderabad, India",
    type: "Production Engineering Internship",
    summary:
      "Shipped production AI applications, real-time voice hiring infrastructure, custom MCP tooling, and serverless backend microservices across enterprise legal and recruitment products.",
    highlights: [
      "Built an AI interview platform for Medhas Academy (Next.js, TypeScript, PostgreSQL, LiveKit, Gemini Live) automating resume screening, live AI voice interviews, and evidence-backed scorecards; used to interview hundreds of candidates.",
      "Designed and shipped a Semantic Search MCP Server (2 custom MCP tools) for a legal AI application, integrating AI-driven keyword extraction, Indian legal search, and Qdrant semantic caching over HTTP; cut redundant API calls by ~60% and repeat-query latency from ~5s to ~1s.",
      "Architected and deployed 4 production microservices (Express.js, Bun.js, Docker, AWS Lambda, API Gateway) powering serverless backend infrastructure for AI applications.",
      "Developed production-grade AI features for CouncilGPT, an enterprise legal AI platform, by building Agentic AI workflows, RAG pipelines, FastAPI backend APIs, WebSockets/SSE real-time streams, and scalable Next.js frontend components in an Agile environment.",
    ],
    systems: [
      {
        id: "medhas-academy",
        name: "Medhas Academy",
        category: "AI Voice Interview Platform",
        summary:
          "End-to-end hiring platform combining automated resume screening, live AI voice interviews, and evidence-backed candidate scorecards used across hundreds of interviews.",
        impact: "Hundreds of candidates interviewed",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "LiveKit", "Gemini Live"],
      },
      {
        id: "semantic-mcp",
        name: "Semantic Search MCP Server",
        category: "Model Context Protocol · Vector Cache",
        summary:
          "2 custom MCP tools over HTTP integrating AI-driven keyword extraction, Indian legal search, and Qdrant semantic caching.",
        impact: "~60% fewer API calls · ~5s → ~1s repeat latency",
        stack: ["MCP Server", "Qdrant", "Semantic Search", "HTTP"],
      },
      {
        id: "councilgpt",
        name: "CouncilGPT",
        category: "Enterprise Legal AI Platform",
        summary:
          "Production Agentic AI workflows, multi-agent orchestration, RAG pipelines, real-time WebSockets/SSE streaming, FastAPI endpoints, and scalable Next.js UI.",
        impact: "Enterprise legal AI production delivery",
        stack: ["Agentic AI", "RAG", "FastAPI", "Next.js", "WebSockets/SSE"],
      },
      {
        id: "serverless-microservices",
        name: "4 Production Microservices",
        category: "Serverless AI Infrastructure",
        summary:
          "Architected and deployed 4 containerized serverless backend microservices powering production AI workflows and API orchestration.",
        impact: "4 production services deployed",
        stack: ["Express.js", "Bun.js", "Docker", "AWS Lambda", "API Gateway"],
      },
    ],
    tags: [
      "Agentic AI",
      "RAG Pipelines",
      "MCP Servers",
      "Qdrant",
      "FastAPI",
      "Next.js",
      "LiveKit",
      "AWS Lambda",
      "Docker",
    ],
  },
];

export const EDUCATION: EducationEntry = {
  institution: "CMR College of Engineering and Technology (CMRCET)",
  degree: "B.E. in Computer Science and Engineering",
  period: "Aug 2023 – Jun 2027",
  cgpa: "CGPA: 8.0 / 10",
  location: "Hyderabad, India",
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "300+ Data Structures & Algorithms Problems Solved",
    detail:
      "Consistent algorithmic problem solving on LeetCode focused on time/space-optimal solutions.",
    href: "https://leetcode.com/u/Vamshi_vamsharaj",
    linkLabel: "LeetCode Profile",
  },
  {
    title: "Full Stack Web Development Certification (Udemy)",
    detail:
      "Comprehensive full-stack training covering HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, and MongoDB.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "cairn",
    number: "01 / 03",
    category: "AI Engineering",
    tag: "AI Engineering · Production RAG Assistant",
    name: "Cairn",
    subtitle: "Production-Ready RAG Knowledge Assistant",
    description:
      "A retrieval-augmented generation knowledge assistant built for accurate, verifiable answers over evolving document collections — pairing incremental vector ingestion with a responsive streaming chat experience.",
    architectureNote:
      "Python/FastAPI retrieval engine backed by sqlite-vec and Qwen embeddings, paired with a Next.js 15 + Zustand + Radix UI client supporting abortable streaming responses.",
    features: [
      "Vector similarity search via sqlite-vec and Qwen embeddings",
      "Incremental document ingestion pipeline for up-to-date retrieval",
      "Streaming chat interface with abortable in-flight requests",
      "Next.js 15 frontend with custom design system, Zustand & Radix UI",
    ],
    stack: [
      "Python",
      "FastAPI",
      "sqlite-vec",
      "Qwen Embeddings",
      "Next.js 15",
      "TypeScript",
      "Zustand",
      "Radix UI",
    ],
    github: "https://github.com/vamshi-vamsharaj/rag-system",
    githubLabel: "GitHub",
    reverse: false,
  },
  {
    id: "ainotes",
    number: "02 / 03",
    category: "AI + Full-Stack",
    tag: "AI + Full-Stack · Productivity Platform",
    name: "AI Notes Workspace",
    subtitle: "AI-Powered Notes Management Platform",
    description:
      "An intelligent workspace for creating, organizing, and enriching technical notes with JWT-secured authentication, protected client routes, and AI-assisted productivity workflows.",
    architectureNote:
      "Asynchronous FastAPI + PostgreSQL/Supabase backend services powering a React, TypeScript, and Tailwind CSS workspace dashboard.",
    features: [
      "JWT-based authentication with protected routes and session security",
      "AI-assisted note workflows and structured workspace organization",
      "Async FastAPI & PostgreSQL backend APIs with Supabase integration",
      "Responsive React, TypeScript, and Tailwind CSS dashboard",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
      "JWT Auth",
    ],
    github: "https://github.com/vamshi-vamsharaj/ai-notes-workspace",
    githubLabel: "GitHub",
    demo: "https://ai-notes-workspace-pi.vercel.app/dashboard",
    reverse: true,
  },
  {
    id: "localgig",
    number: "03 / 03",
    category: "Full-Stack",
    tag: "Full-Stack · Marketplace Platform",
    name: "LocalGig",
    subtitle: "Full-Stack Gig Marketplace Platform",
    description:
      "A two-sided local gig marketplace enabling users to post neighborhood tasks, discover nearby opportunities, apply for gigs, and manage applications end-to-end.",
    architectureNote:
      "Next.js and Tailwind CSS frontend connected to Node.js/Express REST APIs and optimized MongoDB/Mongoose queries for desktop and mobile.",
    features: [
      "Post tasks, discover nearby gigs, and manage application lifecycles",
      "Secure authentication and interactive client/worker dashboards",
      "Optimized Express.js REST APIs and MongoDB Mongoose schemas",
      "Responsive Next.js and Tailwind CSS interface across desktop and mobile",
    ],
    stack: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
    ],
    github: "https://github.com/vamshi-vamsharaj/localgig",
    githubLabel: "GitHub",
    demo: "https://localgig.vercel.app/",
    reverse: false,
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    name: "Log Book",
    tag: "Full-Stack SaaS · Multi-Horizon Productivity Planner",
    description:
      "Full-stack productivity SaaS combining six-horizon planning (Year to Day), an intelligent carry-forward task engine, drag-and-drop unscheduled inbox, multi-view calendar, and peer lending tracker.",
    highlights: [
      "Better Auth, Zod validation, and TanStack Query optimistic updates",
      "One-click guest demo mode with server-side safeguards on Neon PostgreSQL",
    ],
    stack: [
      "Next.js 15",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
      "TanStack Query",
      "shadcn/ui",
    ],
    github: "https://github.com/vamshi-vamsharaj/log-book",
    githubLabel: "GitHub",
    demo: "https://log-book-five-chi.vercel.app/",
  },
];

export const SKILL_TABS: SkillTab[] = [
  {
    id: "ai",
    label: "AI & Agentic Systems",
    summary:
      "Production retrieval, tool-calling servers, vector caching, and real-time LLM orchestration.",
    skills: [
      { name: "Agentic AI Workflows", tag: "Orchestration" },
      { name: "RAG Pipelines", tag: "Retrieval" },
      { name: "LLM Orchestration", tag: "Multi-Agent" },
      { name: "MCP Servers", tag: "Tool Protocol" },
      { name: "Semantic Search", tag: "Vectors" },
      { name: "Embeddings", tag: "Qwen / Dense" },
      { name: "Gemini Live", tag: "Voice AI" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    summary:
      "Accessible, typed, motion-refined interfaces built with modern React and Next.js.",
    skills: [
      { name: "Next.js", tag: "App Router" },
      { name: "React.js", tag: "UI Architecture" },
      { name: "TypeScript", tag: "Type Safety" },
      { name: "Tailwind CSS", tag: "Design Systems" },
      { name: "shadcn/ui", tag: "Primitives" },
      { name: "Radix UI", tag: "Accessibility" },
      { name: "Framer Motion", tag: "Motion" },
      { name: "GSAP", tag: "Animations" },
      { name: "Zustand", tag: "State" },
      { name: "Redux", tag: "State" },
      { name: "Vite", tag: "Bundler" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Real-Time",
    summary:
      "Low-latency APIs, real-time audio/streaming transport, and secure authentication.",
    skills: [
      { name: "FastAPI", tag: "Python Async" },
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "REST / Services" },
      { name: "Bun.js", tag: "Microservices" },
      { name: "RESTful APIs", tag: "Architecture" },
      { name: "JWT Authentication", tag: "Security" },
      { name: "WebSockets", tag: "Real-Time" },
      { name: "WebRTC", tag: "Media" },
      { name: "LiveKit", tag: "Voice Streams" },
      { name: "Server-Sent Events", tag: "Streaming" },
    ],
  },
  {
    id: "databases",
    label: "Databases & Vectors",
    summary:
      "Relational modeling, document aggregation pipelines, and vector indexing for semantic search.",
    skills: [
      { name: "PostgreSQL", tag: "Relational" },
      { name: "Qdrant", tag: "Vector DB" },
      { name: "sqlite-vec", tag: "Embedded Vector" },
      { name: "MongoDB", tag: "NoSQL" },
      { name: "Mongoose", tag: "ODM" },
      { name: "MySQL", tag: "Relational" },
      { name: "Supabase", tag: "Postgres BaaS" },
      { name: "Firebase", tag: "Realtime / Auth" },
      { name: "Aggregation Pipelines", tag: "Analytics" },
    ],
  },
  {
    id: "cloud",
    label: "Tools & Cloud",
    summary:
      "Containerized serverless infrastructure, CI/CD pipelines, and product design workflows.",
    skills: [
      { name: "Docker", tag: "Containers" },
      { name: "AWS Lambda", tag: "Serverless" },
      { name: "AWS API Gateway", tag: "Routing" },
      { name: "Google Cloud Platform", tag: "Cloud" },
      { name: "Git", tag: "Version Control" },
      { name: "GitHub Actions", tag: "CI/CD" },
      { name: "Vercel", tag: "Deployment" },
      { name: "Figma", tag: "UI/UX" },
      { name: "Claude Code", tag: "AI Dev Workflow" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    summary: "Core programming languages used across AI services, web apps, and systems.",
    skills: [
      { name: "Python", tag: "AI & FastAPI" },
      { name: "TypeScript", tag: "Full-Stack" },
      { name: "JavaScript (ES6+)", tag: "Web" },
      { name: "Java", tag: "DSA & OOP" },
      { name: "SQL", tag: "Queries" },
      { name: "HTML5", tag: "Semantic Web" },
      { name: "CSS3", tag: "Styling" },
    ],
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "rag-mcp",
    pillar: "AI",
    title: "RAG & Semantic Caching",
    description:
      "Built incremental ingestion with sqlite-vec and HTTP MCP servers with Qdrant semantic caching that cut redundant API calls by ~60% and repeat-query latency from ~5s to ~1s.",
  },
  {
    id: "agentic-realtime",
    pillar: "AI",
    title: "Agentic & Voice AI Systems",
    description:
      "Engineered multi-agent legal workflows for CouncilGPT and live voice interviews with LiveKit and Gemini Live for Medhas Academy, delivering evidence-backed outputs.",
  },
  {
    id: "fullstack-ownership",
    pillar: "Full-Stack",
    title: "End-to-End Product Ownership",
    description:
      "Comfortable owning the full vertical — from PostgreSQL, MongoDB, and Qdrant schemas to FastAPI/Node APIs and accessible React & Next.js interfaces.",
  },
  {
    id: "serverless-infra",
    pillar: "Full-Stack",
    title: "Serverless & Microservices",
    description:
      "Architected and deployed 4 production microservices using Express.js, Bun.js, Docker, AWS Lambda, and API Gateway for resilient AI backend workloads.",
  },
  {
    id: "streaming-ux",
    pillar: "Core",
    title: "Streaming & Real-Time UX",
    description:
      "Designed abortable streaming chat interfaces, WebSockets, Server-Sent Events (SSE), and WebRTC audio pipelines with resilient client state management.",
  },
  {
    id: "dsa-craft",
    pillar: "Core",
    title: "Algorithmic & UI Craft",
    description:
      "300+ LeetCode DSA problems solved paired with a sharp eye for clean typography, Radix/shadcn design systems, and responsive performance.",
  },
];

export const CONTACT_ENTRIES: ContactEntry[] = [
  {
    id: "email",
    label: "Email",
    value: "vamshivamsharaj123@gmail.com",
    href: "mailto:vamshivamsharaj123@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/vamshi-vamsharaj",
    href: "https://github.com/vamshi-vamsharaj",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/vamshi-shyamala",
    href: "https://linkedin.com/in/vamshi-shyamala",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    value: "leetcode.com/u/Vamshi_vamsharaj",
    href: "https://leetcode.com/u/Vamshi_vamsharaj",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91 90140 56478",
    href: "tel:+919014056478",
  },
];
