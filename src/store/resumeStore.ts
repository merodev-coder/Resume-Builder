import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Resume, Template, PersonalInfo, Experience, Education, Project } from '@/types';

interface ResumeState {
  resumes: Resume[];
  currentResume: Resume | null;
  templates: Template[];
  
  // Actions
  createResume: (name: string, templateId: string) => Resume;
  updateResume: (id: string, updates: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  setCurrentResume: (resume: Resume | null) => void;
  updatePersonalInfo: (id: string, info: Partial<PersonalInfo>) => void;
  addExperience: (resumeId: string, experience: Omit<Experience, 'id'>) => void;
  updateExperience: (resumeId: string, expId: string, updates: Partial<Experience>) => void;
  deleteExperience: (resumeId: string, expId: string) => void;
  addEducation: (resumeId: string, education: Omit<Education, 'id'>) => void;
  updateEducation: (resumeId: string, eduId: string, updates: Partial<Education>) => void;
  deleteEducation: (resumeId: string, eduId: string) => void;
  addSkill: (resumeId: string, skill: string) => void;
  removeSkill: (resumeId: string, skill: string) => void;
  addProject: (resumeId: string, project: Omit<Project, 'id'>) => void;
  updateProject: (resumeId: string, projId: string, updates: Partial<Project>) => void;
  deleteProject: (resumeId: string, projId: string) => void;
  changeTemplate: (resumeId: string, templateId: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const defaultPersonalInfo: PersonalInfo = {
  name: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
};

const defaultTemplates: Template[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and simple design that puts your content first',
    thumbnail: '/templates/minimal.png',
    premium: false,
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary layout with a professional touch',
    thumbnail: '/templates/modern.png',
    premium: false,
  },
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Magazine-inspired design for creative professionals',
    thumbnail: '/templates/editorial.png',
    premium: true,
  },
  {
    id: 'technical',
    name: 'Technical',
    description: 'Structured layout perfect for engineers and developers',
    thumbnail: '/templates/technical.png',
    premium: true,
  },
  {
    id: 'bold',
    name: 'Bold',
    description: 'Stand out with this striking design',
    thumbnail: '/templates/bold.png',
    premium: true,
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'Fit more content on a single page',
    thumbnail: '/templates/compact.png',
    premium: false,
  },
];

export const useResumeStore = create<ResumeState>()(
  persist(
    (set, get) => ({
      resumes: [],
      currentResume: null,
      templates: defaultTemplates,

      createResume: (name: string, templateId: string) => {
        const newResume: Resume = {
          id: generateId(),
          name,
          templateId,
          createdAt: new Date(),
          updatedAt: new Date(),
          personalInfo: { ...defaultPersonalInfo },
          experience: [],
          education: [],
          skills: [],
          projects: [],
        };
        set((state) => ({
          resumes: [...state.resumes, newResume],
          currentResume: newResume,
        }));
        return newResume;
      },

      updateResume: (id: string, updates: Partial<Resume>) => {
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...r, ...updates, updatedAt: new Date() } : r
          ),
          currentResume:
            state.currentResume?.id === id
              ? { ...state.currentResume, ...updates, updatedAt: new Date() }
              : state.currentResume,
        }));
      },

      deleteResume: (id: string) => {
        set((state) => ({
          resumes: state.resumes.filter((r) => r.id !== id),
          currentResume: state.currentResume?.id === id ? null : state.currentResume,
        }));
      },

      setCurrentResume: (resume: Resume | null) => {
        set({ currentResume: resume });
      },

      updatePersonalInfo: (id: string, info: Partial<PersonalInfo>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === id);
        if (resume) {
          const updatedResume = {
            ...resume,
            personalInfo: { ...resume.personalInfo, ...info },
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === id ? updatedResume : r)),
            currentResume: state.currentResume?.id === id ? updatedResume : state.currentResume,
          });
        }
      },

      addExperience: (resumeId: string, experience: Omit<Experience, 'id'>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const newExp: Experience = { ...experience, id: generateId() };
          const updatedResume = {
            ...resume,
            experience: [...resume.experience, newExp],
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      updateExperience: (resumeId: string, expId: string, updates: Partial<Experience>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            experience: resume.experience.map((e) =>
              e.id === expId ? { ...e, ...updates } : e
            ),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      deleteExperience: (resumeId: string, expId: string) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            experience: resume.experience.filter((e) => e.id !== expId),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      addEducation: (resumeId: string, education: Omit<Education, 'id'>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const newEdu: Education = { ...education, id: generateId() };
          const updatedResume = {
            ...resume,
            education: [...resume.education, newEdu],
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      updateEducation: (resumeId: string, eduId: string, updates: Partial<Education>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            education: resume.education.map((e) =>
              e.id === eduId ? { ...e, ...updates } : e
            ),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      deleteEducation: (resumeId: string, eduId: string) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            education: resume.education.filter((e) => e.id !== eduId),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      addSkill: (resumeId: string, skill: string) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume && !resume.skills.includes(skill)) {
          const updatedResume = {
            ...resume,
            skills: [...resume.skills, skill],
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      removeSkill: (resumeId: string, skill: string) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            skills: resume.skills.filter((s) => s !== skill),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      addProject: (resumeId: string, project: Omit<Project, 'id'>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const newProj: Project = { ...project, id: generateId() };
          const updatedResume = {
            ...resume,
            projects: [...resume.projects, newProj],
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      updateProject: (resumeId: string, projId: string, updates: Partial<Project>) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            projects: resume.projects.map((p) =>
              p.id === projId ? { ...p, ...updates } : p
            ),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      deleteProject: (resumeId: string, projId: string) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            projects: resume.projects.filter((p) => p.id !== projId),
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },

      changeTemplate: (resumeId: string, templateId: string) => {
        const state = get();
        const resume = state.resumes.find((r) => r.id === resumeId);
        if (resume) {
          const updatedResume = {
            ...resume,
            templateId,
            updatedAt: new Date(),
          };
          set({
            resumes: state.resumes.map((r) => (r.id === resumeId ? updatedResume : r)),
            currentResume: state.currentResume?.id === resumeId ? updatedResume : state.currentResume,
          });
        }
      },
    }),
    {
      name: 'resume-storage',
    }
  )
);
