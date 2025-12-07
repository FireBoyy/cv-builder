'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';

interface TemplateProps {
  cv: CVData;
}

export default function ClassicTemplate({ cv }: TemplateProps) {
  const { personalInfo, professionalSummary, workExperience, education, skills, languages, certificates, projects, references, sections } = cv;
  
  const enabledSections = sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);

  const renderSection = (sectionType: string) => {
    switch (sectionType) {
      case 'personalInfo':
        return null;
      
      case 'summary':
        if (!professionalSummary) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Professional Summary
            </h2>
            <p className="text-gray-700 mt-3">{professionalSummary}</p>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Work Experience
            </h2>
            <div className="space-y-4 mt-3">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-600 italic">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-gray-700 italic">
                    {exp.company}{exp.location && `, ${exp.location}`}
                  </div>
                  {exp.description && (
                    <p className="text-gray-600 mt-2 whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        if (education.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Education
            </h2>
            <div className="space-y-4 mt-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <span className="text-sm text-gray-600 italic">
                      {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </span>
                  </div>
                  <div className="text-gray-700 italic">
                    {edu.institution}{edu.location && `, ${edu.location}`}
                  </div>
                  {edu.gpa && <div className="text-gray-600 mt-1">GPA: {edu.gpa}</div>}
                  {edu.description && (
                    <p className="text-gray-600 mt-2 whitespace-pre-line">{edu.description}</p>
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
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Skills
            </h2>
            <div className="mt-3">
              {skills.map((skill) => (
                <span key={skill.id} className="inline-block mr-3 mb-2 text-gray-700">
                  {skill.name}
                  {skill.level && ` (${skill.level}/5)`}
                  {skill !== skills[skills.length - 1] && ','}
                </span>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Languages
            </h2>
            <div className="mt-3 space-y-1">
              {languages.map((lang) => (
                <div key={lang.id} className="text-gray-700">
                  <span className="font-medium">{lang.name}</span>: {lang.level}
                </div>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Certificates & Licenses
            </h2>
            <div className="space-y-3 mt-3">
              {certificates.map((cert) => (
                <div key={cert.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-gray-600 italic">{formatDate(cert.date)}</span>
                  </div>
                  <div className="text-gray-700">{cert.issuer}</div>
                  {cert.credentialId && (
                    <div className="text-sm text-gray-600">Credential ID: {cert.credentialId}</div>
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
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              Projects
            </h2>
            <div className="space-y-4 mt-3">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-600 italic">
                      {formatDate(project.startDate)} - {project.current ? 'Present' : formatDate(project.endDate)}
                    </span>
                  </div>
                  {project.description && (
                    <p className="text-gray-600 mt-2">{project.description}</p>
                  )}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="text-sm text-gray-600 mt-1">
                      Technologies: {project.technologies.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'references':
        if (references.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-2 pb-1 border-b-2 border-gray-800 uppercase">
              References
            </h2>
            <div className="grid grid-cols-2 gap-4 mt-3">
              {references.map((ref) => (
                <div key={ref.id}>
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <div className="text-gray-700 italic">{ref.position}</div>
                  <div className="text-gray-600">{ref.company}</div>
                  <div className="text-sm text-gray-600 mt-1">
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
    <div className="w-full max-w-[210mm] mx-auto bg-white shadow-lg font-serif" style={{ minHeight: '297mm' }}>
      {/* Header */}
      <div className="text-center p-12 pb-6 border-b-4 border-gray-800">
        <h1 className="text-4xl font-bold mb-3 text-gray-900 uppercase tracking-wide">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {(personalInfo.city || personalInfo.country) && <span>•</span>}
          {(personalInfo.city || personalInfo.country) && (
            <span>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
          )}
        </div>
        
        {(personalInfo.linkedIn || personalInfo.website) && (
          <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mt-2">
            {personalInfo.linkedIn && <span>{personalInfo.linkedIn}</span>}
            {personalInfo.website && personalInfo.linkedIn && <span>•</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-12 pt-6">
        {enabledSections.map((section) => (
          <div key={section.id}>
            {renderSection(section.type)}
          </div>
        ))}
      </div>
    </div>
  );
}
