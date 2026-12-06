export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  impactBadge: string;
  metrics: { label: string; value: string; pct: number }[];
  highlights: string[];
  skills: string[];
}

export interface Project {
  id: string;
  fileNo: string;
  name: string;
  subtitle: string;
  stamp: string;
  description: string;
  tech: string[];
  metrics: string;
  headlineStat: { value: string; label: string };
  link?: string;
  linkLabel?: string;
  widget: 'datathon' | 'triage' | 'aem' | 'nudge';
  dossier: {
    challenge: string;
    approach: string[];
    impact: string[];
    stack: string[];
  };
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  code: string;
  url?: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface Education {
  degree: string;
  school: string;
  year: string;
  note?: string;
}
