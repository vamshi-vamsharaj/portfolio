import type { NavLink, Stat, TechChip, SkillTab, Project, TimelineItem, WhyCard, Testimonial, ContactEntry } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { href: "#about",      label: "About"      },
  { href: "#skills",     label: "Skills"     },
  { href: "#projects",   label: "Projects"   },
  { href: "#experience", label: "Experience" },
  { href: "#contact",    label: "Contact"    },
];

export const HERO_STATS: Stat[] = [
  { number: "10+", label: "Projects Built"  },
  { number: "4+",  label: "SaaS Platforms"  },
  { number: "20+", label: "Tech Stack"      },
];

export const HERO_CHIPS: TechChip[] = [
  { label: "React",      highlight: true  },
  { label: "Next.js",    highlight: true  },
  { label: "TypeScript", highlight: true  },
  { label: "Node.js",    highlight: false },
  { label: "MongoDB",    highlight: false },
  { label: "PostgreSQL", highlight: false },
  { label: "Docker",     highlight: false },
];

export const SKILL_TABS: SkillTab[] = [
  { id: "frontend", label: "Frontend", skills: [
    { icon: "⚛️", name: "React.js"      },
    { icon: "▲",  name: "Next.js"       },
    { icon: "🎨", name: "Tailwind CSS"  },
    { icon: "🧩", name: "shadcn/ui"     },
    { icon: "🎬", name: "Framer Motion" },
    { icon: "✨", name: "GSAP"          },
    { icon: "🔄", name: "Redux"         },
    { icon: "⚡", name: "Vite"          },
  ]},
  { id: "backend", label: "Backend", skills: [
    { icon: "🟢", name: "Node.js"    },
    { icon: "🚂", name: "Express.js" },
    { icon: "🐍", name: "FastAPI"    },
    { icon: "🔌", name: "REST APIs"  },
    { icon: "🔐", name: "JWT Auth"   },
    { icon: "🔑", name: "OAuth"      },
  ]},
  { id: "databases", label: "Databases", skills: [
    { icon: "🍃", name: "MongoDB"    },
    { icon: "🐘", name: "PostgreSQL" },
    { icon: "🐬", name: "MySQL"      },
    { icon: "🔥", name: "Firebase"   },
    { icon: "⚡", name: "Supabase"   },
    { icon: "🦔", name: "Mongoose"   },
  ]},
  { id: "languages", label: "Languages", skills: [
    { icon: "🟡", name: "JavaScript" },
    { icon: "🔷", name: "TypeScript" },
    { icon: "🐍", name: "Python"     },
    { icon: "☕", name: "Java"        },
    { icon: "🗄️", name: "SQL"        },
    { icon: "🌐", name: "HTML5"      },
    { icon: "🎨", name: "CSS3"       },
  ]},
  { id: "tools", label: "Tools & AI", skills: [
    { icon: "🐳", name: "Docker"                 },
    { icon: "🐙", name: "Git"                    },
    { icon: "🐱", name: "GitHub"                 },
    { icon: "▲",  name: "Vercel"                 },
    { icon: "🎯", name: "Figma"                  },
    { icon: "🤗", name: "Hugging Face"           },
    { icon: "🧠", name: "Reinforcement Learning" },
  ]},
];

export const PROJECTS: Project[] = [
  {
    id: "localgig", number: "01 / 04",
    tag: "Full-Stack · SaaS Platform", name: "LocalGig",
    description: "A full-featured gig marketplace platform connecting local service providers with clients — think Fiverr for hyperlocal work.",
    features: [
      "Role-based auth for clients and freelancers",
      "Real-time messaging and job board",
      "Booking, payments, and review system",
      "Admin dashboard with analytics",
    ],
    stack: ["React","Node.js","MongoDB","Express","JWT"],
    github: "https://github.com/vamshi-vamsharaj/localgig",
    demo:   "https://localgig.vercel.app/",
    reverse: false,
  },
  {
    id: "applyflow", number: "02 / 04",
    tag: "Productivity · Kanban", name: "ApplyFlow",
    description: "A Kanban-style job application tracker built for modern job seekers — drag, drop, and stay organised through every stage of your search.",
    features: [
      "Drag-and-drop Kanban board",
      "Application status tracking with notes",
      "Interview reminders and follow-up prompts",
      "Analytics dashboard with insights",
    ],
    stack: ["React","TypeScript","Node.js","PostgreSQL","Tailwind"],
    github: "https://github.com/vamshi-vamsharaj/applyflow",
    demo:   "https://applyflow-iota.vercel.app",
    reverse: true,
  },
  {
    id: "ainotes", number: "03 / 04",
    tag: "AI-Powered · Productivity", name: "AI Notes Workspace",
    description: "An intelligent notes platform with AI summarisation, semantic search, and a clean writing environment — like Notion meets GPT.",
    features: [
      "AI-powered note summarisation",
      "Semantic search across all notes",
      "Smart tagging and categorisation",
      "Markdown editor with rich formatting",
    ],
    stack: ["Next.js","TypeScript","FastAPI","MongoDB","Hugging Face"],
    github: "https://github.com/vamshi-vamsharaj/ai-notes-workspace",
    demo:   "https://ai-notes-workspace-pi.vercel.app/dashboard",
    reverse: false,
  },
  {
    id: "crm", number: "04 / 04",
    tag: "CRM · Full-Stack", name: "Lead Management CRM",
    description: "A full-stack sales and lead tracking CRM for startups and small teams — built to replace spreadsheets with a clean, fast workflow.",
    features: [
      "Lead pipeline with stages and priorities",
      "Contact and deal management",
      "Team collaboration and activity logs",
      "Sales analytics and reporting dashboard",
    ],
    stack: ["React","Node.js","PostgreSQL","Express","JWT"],
    github: "https://github.com/vamshi-vamsharaj/lead-management-crm",
    demo:   "https://leadflow-sigma-ten.vercel.app/",
    reverse: true,
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    date: "2025 — Present", role: "Full-Stack Developer",
    company: "Freelance & Personal Projects",
    description: "Building full-stack SaaS platforms and web applications end-to-end. Focused on production-quality code, clean architecture, and polished UI/UX across React, Node.js, and database systems.",
    tags: ["React","Next.js","Node.js","MongoDB"],
  },
  {
    date: "2024 — 2025", role: "AI & Full-Stack Projects",
    company: "Self-Initiated",
    description: "Developed AI-integrated applications using Hugging Face, FastAPI, and reinforcement learning. Combined strong frontend skills with Python-based backend services and machine learning pipelines.",
    tags: ["Python","FastAPI","Hugging Face"],
  },
  {
    date: "2023 — Present", role: "B.Tech in Computer Science",
    company: "Hyderabad, India",
    description: "Studying computer science fundamentals, data structures, algorithms, databases, and software engineering. Applying academic knowledge through hands-on projects and open source contributions.",
    tags: ["CS Fundamentals","Algorithms","DBMS"],
  },
];

export const WHY_CARDS: WhyCard[] = [
  { icon: "🎯", title: "Product-Minded Thinking",  description: "I don't just write code — I think about user flows, business goals, and product quality at every step of development." },
  { icon: "⚡", title: "Fast Turnaround",           description: "I ship fast without sacrificing quality. Comfortable moving at startup pace with production-grade output from day one." },
  { icon: "🧩", title: "Full-Stack Ownership",      description: "From database schema to polished UI, I handle the full stack — no context switching between teams for simple features." },
  { icon: "🎨", title: "Design Sensibility",        description: "Strong eye for detail and UI craft. I build interfaces that feel premium and professional, not generic or template-like." },
  { icon: "🤝", title: "Clear Communication",       description: "I write clean docs, give honest updates, and stay aligned with stakeholders throughout any engagement." },
  { icon: "🔬", title: "Continuous Learner",        description: "Always exploring new tools and frameworks. When AI, edge computing, or a new paradigm emerges, I'm already building with it." },
];


export const CONTACT_ENTRIES: ContactEntry[] = [
  { label: "Email",    value: "vamshivamsharaj123@gmail.com", href: "mailto:vamshivamsharaj123@gmail.com",    icon: "📧" },
  { label: "GitHub",   value: "github.com/vamshi-vamsharaj",  href: "https://github.com/vamshi-vamsharaj",    icon: "🐙" },
  { label: "LinkedIn", value: "linkedin.com/in/vamshi-shyamala", href: "https://linkedin.com/in/vamshi-shyamala", icon: "💼" },
  { label: "Phone",    value: "+91 90140 56478",              href: "tel:+919014056478",                     icon: "📱" },
];
