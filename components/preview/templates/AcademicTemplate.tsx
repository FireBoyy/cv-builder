'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from 'lucide-react';

interface TemplateProps {
  cv: CVData;
}

export default function AcademicTemplate({ cv }: TemplateProps) {
  const { personalInfo, professionalSummary, workExperience, education, skills, languages, certificates, projects, references, sections } = cv;
  
  const enabledSections = sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);

  const renderSection = (sectionType: string) => {
    switch (sectionType) {
      case 'personalInfo':
        return null; // Rendered in header
      
      case 'summary':
        if (!professionalSummary) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              RESEARCH INTERESTS & OBJECTIVES
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify">{professionalSummary}</p>
          </div>
        );

      case 'education':
        if (education.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              EDUCATION
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <div className="text-gray-700 italic">{edu.institution}</div>
                      {edu.location && <div className="text-gray-600">{edu.location}</div>}
                    </div>
                    <span className="text-sm text-gray-600">
                      {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </span>
                  </div>
                  {edu.gpa && (
                    <div className="text-sm text-gray-600 mt-1">GPA: {edu.gpa}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              ACADEMIC & PROFESSIONAL EXPERIENCE
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <div className="text-gray-700 italic">{exp.company}</div>
                      {exp.location && <div className="text-gray-600">{exp.location}</div>}
                    </div>
                    <span className="text-sm text-gray-600">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="text-gray-600 mt-2 text-sm leading-relaxed">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              RESEARCH PROJECTS & PUBLICATIONS
            </h2>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-bold text-gray-900">{project.name}</h3>
                  {project.technologies && (
                    <div className="text-sm text-gray-600 italic mb-1">{project.technologies}</div>
                  )}
                  {project.description && (
                    <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                  )}
                  {project.url && (
                    <div className="text-sm text-blue-600 mt-1">Available at: {project.url}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        if (skills.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              TECHNICAL SKILLS & COMPETENCIES
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {skills.map((skill) => (
                <div key={skill.id} className="flex justify-between">
                  <span className="text-gray-900">{skill.name}</span>
                  <span className="text-sm text-gray-600">{skill.level}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              LANGUAGES
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between">
                  <span className="text-gray-900">{lang.name}</span>
                  <span className="text-sm text-gray-600">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              CERTIFICATIONS & AWARDS
            </h2>
            <div className="space-y-2">
              {certificates.map((cert) => (
                <div key={cert.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-gray-600">{formatDate(cert.date)}</span>
                  </div>
                  <div className="text-gray-700 text-sm">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'references':
        if (references.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 text-center border-b-2 border-gray-400 pb-2">
              REFERENCES
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {references.map((ref) => (
                <div key={ref.id} className="text-sm">
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <div className="text-gray-700">{ref.position}</div>
                  <div className="text-gray-600">{ref.company}</div>
                  <div className="text-gray-600 mt-1">
                    <div>{ref.email}</div>
                    <div>{ref.phone}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-[210mm] mx-auto bg-white shadow-lg" style={{ minHeight: '297mm' }}>
      {/* Header */}
      <div className="text-center border-b-4 border-gray-400 pb-6 pt-12 px-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700 max-w-2xl mx-auto">
          {personalInfo.email && (
            <div className="flex items-center justify-center gap-2 contact-info">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center justify-center gap-2 contact-info">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {(personalInfo.city || personalInfo.country) && (
            <div className="flex items-center justify-center gap-2 contact-info">
              <MapPin className="w-4 h-4" />
              <span>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
            </div>
          )}
          {personalInfo.linkedIn && (
            <div className="flex items-center justify-center gap-2 contact-info">
              <Linkedin className="w-4 h-4" />
              <span>{personalInfo.linkedIn}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center justify-center gap-2 contact-info">
              <Globe className="w-4 h-4" />
              <span>{personalInfo.website}</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-12 pb-16">
        {enabledSections.map((section) => (
          <div key={section.id} className="cv-section">
            {renderSection(section.type)}
          </div>
        ))}
      </div>
    </div>
  );
}