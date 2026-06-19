export interface NavLink   { href: string; label: string; }
export interface Stat      { number: string; label: string; }
export interface TechChip  { label: string; highlight: boolean; }
export interface Skill     { icon: string; name: string; }
export interface SkillTab  { id: string; label: string; skills: Skill[]; }

export interface Project {
  id: string; number: string; tag: string; name: string;
  description: string; features: string[]; stack: string[];
  github: string; demo: string; reverse?: boolean;
}

export interface TimelineItem {
  date: string; role: string; company: string;
  description: string; tags: string[];
}

export interface WhyCard      { icon: string; title: string; description: string; }
export interface ContactEntry { label: string; value: string; href: string; icon: string; }
