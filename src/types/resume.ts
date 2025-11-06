export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  grade?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  duration: string;
  highlights?: string[];
}

export interface Skill {
  id: string;
  name: string;
  proficiency: number;
  category: 'technical' | 'soft' | 'language';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
}

export interface UserProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export interface ResumeData {
  profile: UserProfile;
  education: Education[];
  projects: Project[];
  skills: Skill[];
  achievements: Achievement[];
  summary?: string;
}

export interface ATSAnalysis {
  score: number;
  feedback: string[];
  missingKeywords: string[];
  strengths: string[];
  improvements: string[];
}

export type ResumeTemplate = 'modern' | 'classic' | 'creative';
export type Theme = 'light' | 'dark';
