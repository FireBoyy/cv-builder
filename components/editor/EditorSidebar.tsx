'use client';

import { useState } from 'react';
import { useHydration } from '@/hooks/useHydration';
import { 
  User, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Languages as LanguagesIcon, 
  BadgeCheck, 
  FolderGit2, 
  Users,
  ChevronRight,
  Settings
} from 'lucide-react';

// Import form components - these will only render after hydration
import PersonalInfoForm from './forms/PersonalInfoForm';
import ProfessionalSummaryForm from './forms/ProfessionalSummaryForm';
import WorkExperienceForm from './forms/WorkExperienceForm';
import EducationForm from './forms/EducationForm';
import SkillsForm from './forms/SkillsForm';
import LanguagesForm from './forms/LanguagesForm';
import CertificatesForm from './forms/CertificatesForm';
import ProjectsForm from './forms/ProjectsForm';
import ReferencesForm from './forms/ReferencesForm';

interface EditorSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const sections = [
  { id: 'personal-info', label: 'Personal Information', icon: User },
  { id: 'summary', label: 'Professional Summary', icon: FileText },
  { id: 'work-experience', label: 'Work Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Award },
  { id: 'languages', label: 'Languages', icon: LanguagesIcon },
  { id: 'certificates', label: 'Certificates', icon: BadgeCheck },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'references', label: 'References', icon: Users },
];

export default function EditorSidebar({ activeSection, setActiveSection }: EditorSidebarProps) {
  const hydrated = useHydration();
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    'personal-info': true,
    'summary': false,
    'work-experience': false,
    'education': false,
    'skills': false,
    'languages': false,
    'certificates': false,
    'projects': false,
    'references': false,
  });

  if (!hydrated) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      // Collapse all others and expand clicked one
      const newState: { [key: string]: boolean } = {};
      sections.forEach(s => {
        newState[s.id] = s.id === sectionId ? !prev[sectionId] : false;
      });
      return newState;
    });
    setActiveSection(sectionId);
  };

  const renderForm = (sectionId: string) => {
    switch (sectionId) {
      case 'personal-info':
        return <PersonalInfoForm />;
      case 'summary':
        return <ProfessionalSummaryForm />;
      case 'work-experience':
        return <WorkExperienceForm />;
      case 'education':
        return <EducationForm />;
      case 'skills':
        return <SkillsForm />;
      case 'languages':
        return <LanguagesForm />;
      case 'certificates':
        return <CertificatesForm />;
      case 'projects':
        return <ProjectsForm />;
      case 'references':
        return <ReferencesForm />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      <div className="p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <h2 className="text-lg font-semibold text-gray-900">Edit Your CV</h2>
        <p className="text-xs text-gray-500 mt-1">Click on a section to expand and edit</p>
      </div>

      {/* Accordion Style Sections */}
      <div className="flex-1">
        {sections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections[section.id];
          
          return (
            <div key={section.id} className="border-b border-gray-200">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className={`w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors ${
                  isExpanded ? 'bg-primary-50 border-l-4 border-primary-600' : 'border-l-4 border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isExpanded ? 'text-primary-600' : 'text-gray-600'}`} />
                  <div className="flex flex-col items-start">
                    <span className={`font-medium text-sm ${isExpanded ? 'text-primary-700' : 'text-gray-900'}`}>
                      {section.label}
                    </span>
                    {!isExpanded && (
                      <span className="text-xs text-gray-500">
                        Click to expand
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight 
                  className={`w-5 h-5 flex-shrink-0 transition-transform ${
                    isExpanded ? 'rotate-90 text-primary-600' : 'text-gray-400'
                  }`} 
                />
              </button>

              {/* Section Content */}
              {isExpanded && (
                <div className="px-6 py-6 bg-gray-50 border-t border-gray-200 animate-fadeIn">
                  {renderForm(section.id)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
