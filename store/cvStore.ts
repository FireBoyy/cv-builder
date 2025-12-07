import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CVData, WorkExperience, Education, Skill, Language, Certificate, Project, Reference, CustomSection } from '@/types/cv';

interface CVStore {
  cv: CVData;
  updatePersonalInfo: (info: Partial<CVData['personalInfo']>) => void;
  updateProfessionalSummary: (summary: string) => void;
  addWorkExperience: (experience: WorkExperience) => void;
  updateWorkExperience: (id: string, experience: Partial<WorkExperience>) => void;
  deleteWorkExperience: (id: string) => void;
  reorderWorkExperience: (startIndex: number, endIndex: number) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  deleteEducation: (id: string) => void;
  reorderEducation: (startIndex: number, endIndex: number) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  addLanguage: (language: Language) => void;
  updateLanguage: (id: string, language: Partial<Language>) => void;
  deleteLanguage: (id: string) => void;
  addCertificate: (certificate: Certificate) => void;
  updateCertificate: (id: string, certificate: Partial<Certificate>) => void;
  deleteCertificate: (id: string) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addReference: (reference: Reference) => void;
  updateReference: (id: string, reference: Partial<Reference>) => void;
  deleteReference: (id: string) => void;
  addCustomSection: (section: CustomSection) => void;
  updateCustomSection: (id: string, section: Partial<CustomSection>) => void;
  deleteCustomSection: (id: string) => void;
  toggleSection: (sectionId: string) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
  updateTemplate: (template: string) => void;
  updateColorScheme: (color: string) => void;
  updateFontSize: (size: number) => void;
  updateSpacing: (spacing: number) => void;
  resetCV: () => void;
  loadCV: (cv: CVData) => void;
}

const initialCV: CVData = {
  id: '',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
  },
  professionalSummary: '',
  workExperience: [],
  education: [],
  skills: [],
  languages: [],
  certificates: [],
  projects: [],
  references: [],
  customSections: [],
  sections: [
    { id: 'personal-info', type: 'personalInfo', enabled: true, order: 0 },
    { id: 'summary', type: 'summary', enabled: true, order: 1 },
    { id: 'work-experience', type: 'workExperience', enabled: true, order: 2 },
    { id: 'education', type: 'education', enabled: true, order: 3 },
    { id: 'skills', type: 'skills', enabled: true, order: 4 },
    { id: 'languages', type: 'languages', enabled: true, order: 5 },
    { id: 'certificates', type: 'certificates', enabled: true, order: 6 },
    { id: 'projects', type: 'projects', enabled: true, order: 7 },
    { id: 'references', type: 'references', enabled: true, order: 8 },
  ],
  template: 'modern',
  colorScheme: '#0ea5e9',
  fontSize: 14,
  spacing: 1,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useCVStore = create<CVStore>()(
  persist(
    (set) => ({
      cv: initialCV,

      updatePersonalInfo: (info) =>
        set((state) => ({
          cv: {
            ...state.cv,
            personalInfo: { ...state.cv.personalInfo, ...info },
            updatedAt: new Date().toISOString(),
          },
        })),

      updateProfessionalSummary: (summary) =>
        set((state) => ({
          cv: {
            ...state.cv,
            professionalSummary: summary,
            updatedAt: new Date().toISOString(),
          },
        })),

      addWorkExperience: (experience) =>
        set((state) => ({
          cv: {
            ...state.cv,
            workExperience: [...state.cv.workExperience, experience],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateWorkExperience: (id, experience) =>
        set((state) => ({
          cv: {
            ...state.cv,
            workExperience: state.cv.workExperience.map((exp) =>
              exp.id === id ? { ...exp, ...experience } : exp
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteWorkExperience: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            workExperience: state.cv.workExperience.filter((exp) => exp.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      reorderWorkExperience: (startIndex, endIndex) =>
        set((state) => {
          const items = Array.from(state.cv.workExperience);
          const [removed] = items.splice(startIndex, 1);
          items.splice(endIndex, 0, removed);
          return {
            cv: {
              ...state.cv,
              workExperience: items,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      addEducation: (education) =>
        set((state) => ({
          cv: {
            ...state.cv,
            education: [...state.cv.education, education],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateEducation: (id, education) =>
        set((state) => ({
          cv: {
            ...state.cv,
            education: state.cv.education.map((edu) =>
              edu.id === id ? { ...edu, ...education } : edu
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteEducation: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            education: state.cv.education.filter((edu) => edu.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      reorderEducation: (startIndex, endIndex) =>
        set((state) => {
          const items = Array.from(state.cv.education);
          const [removed] = items.splice(startIndex, 1);
          items.splice(endIndex, 0, removed);
          return {
            cv: {
              ...state.cv,
              education: items,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      addSkill: (skill) =>
        set((state) => ({
          cv: {
            ...state.cv,
            skills: [...state.cv.skills, skill],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateSkill: (id, skill) =>
        set((state) => ({
          cv: {
            ...state.cv,
            skills: state.cv.skills.map((s) =>
              s.id === id ? { ...s, ...skill } : s
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteSkill: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            skills: state.cv.skills.filter((s) => s.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      addLanguage: (language) =>
        set((state) => ({
          cv: {
            ...state.cv,
            languages: [...state.cv.languages, language],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateLanguage: (id, language) =>
        set((state) => ({
          cv: {
            ...state.cv,
            languages: state.cv.languages.map((l) =>
              l.id === id ? { ...l, ...language } : l
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteLanguage: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            languages: state.cv.languages.filter((l) => l.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      addCertificate: (certificate) =>
        set((state) => ({
          cv: {
            ...state.cv,
            certificates: [...state.cv.certificates, certificate],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateCertificate: (id, certificate) =>
        set((state) => ({
          cv: {
            ...state.cv,
            certificates: state.cv.certificates.map((c) =>
              c.id === id ? { ...c, ...certificate } : c
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteCertificate: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            certificates: state.cv.certificates.filter((c) => c.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      addProject: (project) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: [...state.cv.projects, project],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateProject: (id, project) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: state.cv.projects.map((p) =>
              p.id === id ? { ...p, ...project } : p
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteProject: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            projects: state.cv.projects.filter((p) => p.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      addReference: (reference) =>
        set((state) => ({
          cv: {
            ...state.cv,
            references: [...state.cv.references, reference],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateReference: (id, reference) =>
        set((state) => ({
          cv: {
            ...state.cv,
            references: state.cv.references.map((r) =>
              r.id === id ? { ...r, ...reference } : r
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteReference: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            references: state.cv.references.filter((r) => r.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      addCustomSection: (section) =>
        set((state) => ({
          cv: {
            ...state.cv,
            customSections: [...state.cv.customSections, section],
            updatedAt: new Date().toISOString(),
          },
        })),

      updateCustomSection: (id, section) =>
        set((state) => ({
          cv: {
            ...state.cv,
            customSections: state.cv.customSections.map((s) =>
              s.id === id ? { ...s, ...section } : s
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      deleteCustomSection: (id) =>
        set((state) => ({
          cv: {
            ...state.cv,
            customSections: state.cv.customSections.filter((s) => s.id !== id),
            updatedAt: new Date().toISOString(),
          },
        })),

      toggleSection: (sectionId) =>
        set((state) => ({
          cv: {
            ...state.cv,
            sections: state.cv.sections.map((s) =>
              s.id === sectionId ? { ...s, enabled: !s.enabled } : s
            ),
            updatedAt: new Date().toISOString(),
          },
        })),

      reorderSections: (startIndex, endIndex) =>
        set((state) => {
          const items = Array.from(state.cv.sections);
          const [removed] = items.splice(startIndex, 1);
          items.splice(endIndex, 0, removed);
          const reordered = items.map((item, index) => ({ ...item, order: index }));
          return {
            cv: {
              ...state.cv,
              sections: reordered,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      updateTemplate: (template) =>
        set((state) => ({
          cv: {
            ...state.cv,
            template,
            updatedAt: new Date().toISOString(),
          },
        })),

      updateColorScheme: (color) =>
        set((state) => ({
          cv: {
            ...state.cv,
            colorScheme: color,
            updatedAt: new Date().toISOString(),
          },
        })),

      updateFontSize: (size) =>
        set((state) => ({
          cv: {
            ...state.cv,
            fontSize: size,
            updatedAt: new Date().toISOString(),
          },
        })),

      updateSpacing: (spacing) =>
        set((state) => ({
          cv: {
            ...state.cv,
            spacing,
            updatedAt: new Date().toISOString(),
          },
        })),

      resetCV: () => set({ cv: { ...initialCV, id: Date.now().toString() } }),

      loadCV: (cv) => set({ cv }),
    }),
    {
      name: 'cv-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
