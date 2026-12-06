export interface NavLink {
  href: string;
  label: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface TechChip {
  label: string;
  highlight?: boolean;
}

export type SkillCategoryId =
  | "ai"
  | "frontend"
  | "backend"
  | "databases"
  | "cloud"
  | "languages";

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillTab {
  id: SkillCategoryId;
  label: string;
  summary: string;
  skills: SkillItem[];
}

export interface DisciplinePillar {
  id: "ai" | "fullstack";
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Project {
  id: "cairn" | "ainotes" | "localgig";
  number: string;
  category: "AI Engineering" | "AI + Full-Stack" | "Full-Stack";
  tag: string;
  name: string;
  subtitle: string;
  description: string;
  architectureNote: string;
  features: string[];
  stack: string[];
  github: string;
  githubLabel?: string;
  demo?: string;
  reverse?: boolean;
}

export interface AdditionalProject {
  name: string;
  tag: string;
  description: string;
  highlights: string[];
  stack: string[];
  github: string;
  githubLabel: string;
  demo?: string;
}

export interface ProductionSystem {
  id: string;
  name: string;
  category: string;
  summary: string;
  impact?: string;
  stack: string[];
}

export interface ExperienceEntry {
  date: string;
  role: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  systems: ProductionSystem[];
  tags: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  location: string;
}

export interface AchievementItem {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface CapabilityCard {
  id: string;
  pillar: "AI" | "Full-Stack" | "Core";
  title: string;
  description: string;
}

export interface ContactEntry {
  id: "email" | "github" | "linkedin" | "leetcode" | "phone";
  label: string;
  value: string;
  href: string;
}
