export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: string;
  tech: string[];
  image?: string;
  color: string;
  features?: string[];
  highlights?: { label: string; value: string }[];
  links: { demo?: string; repo?: string };
  featured: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  icon?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
  current: boolean;
}

export interface Education {
  id: string;
  school: string;
  qualification: string;
  period: string;
  description: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;
}
