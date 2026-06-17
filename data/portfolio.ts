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
