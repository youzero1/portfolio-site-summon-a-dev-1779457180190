export type NavItem = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'other';
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  color: string;
};

export type Experience = {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
};

export type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
