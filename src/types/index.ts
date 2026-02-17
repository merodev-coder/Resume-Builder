export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  website?: string;
  linkedin?: string;
}

export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
  technologies: string[];
}

export interface Resume {
  id: string;
  name: string;
  templateId: string;
  createdAt: Date;
  updatedAt: Date;
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  premium: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro';
  theme: 'light' | 'dark';
}

export type ResumeSection = 'personal' | 'experience' | 'education' | 'skills' | 'projects';
