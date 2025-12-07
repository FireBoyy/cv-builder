'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';

interface TemplateProps {
  cv: CVData;
}

export default function MinimalTemplate({ cv }: TemplateProps) {
  const { personalInfo, professionalSummary, workExperience, education, skills, languages, certificates, projects, references, sections } = cv;
  
  const enabledSections = sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);

  const renderSection = (sectionType: string) => {
    switch (sectionType) {
      case 'personalInfo':
        return null;
      
      case 'summary':
        if (!professionalSummary) return null;
        return (
          <div className="mb-8">
            <p className="text-gray-700 leading-relaxed">{professionalSummary}</p>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">Experience</h2>
            <div className="space-y-6">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                    <span className="text-xs text-gray-500">
                      {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    {exp.company} {exp.location && `· ${exp.location}`}
                  </div>
                  {exp.description && (
                    <p className="text-sm text-gray-600 whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        if (education.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">Education</h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                    <span className="text-xs text-gray-500">
                      {formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {edu.institution} {edu.location && `· ${edu.location}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        if (skills.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">Skills</h2>
            <div className="text-sm text-gray-700">
              {skills.map((skill, idx) => (
                <span key={skill.id}>
                  {skill.name}
                  {idx < skills.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">Languages</h2>
            <div className="text-sm text-gray-700">
              {languages.map((lang, idx) => (
                <span key={lang.id}>
                  {lang.name} ({lang.level})
                  {idx < languages.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">Certificates</h2>
            <div className="space-y-3">
              {certificates.map((cert) => (
                <div key={cert.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-900 text-sm">{cert.name}</h3>
                    <span className="text-xs text-gray-500">{formatDate(cert.date)}</span>
                  </div>
                  <div className="text-sm text-gray-600">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">Projects</h2>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-semibold text-gray-900 text-sm">{project.name}</h3>
                  {project.description && (
                    <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'references':
        if (references.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-sm font-bold mb-4 tracking-wider text-gray-500 uppercase">References</h2>
            <div className="grid grid-cols-2 gap-4">
              {references.map((ref) => (
                <div key={ref.id} className="text-sm">
                  <h3 className="font-semibold text-gray-900">{ref.name}</h3>
                  <div className="text-gray-600">{ref.position}</div>
                  <div className="text-gray-600">{ref.company}</div>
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
      <div className="p-12 pb-8">
        <h1 className="text-4xl font-light mb-2 text-gray-900">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        
        <div className="flex flex-wrap gap-3 text-sm text-gray-600 mt-4">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>·</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {(personalInfo.city || personalInfo.country) && <span>·</span>}
          {(personalInfo.city || personalInfo.country) && (
            <span>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
          )}
          {personalInfo.linkedIn && <span>·</span>}
          {personalInfo.linkedIn && <span className="truncate">{personalInfo.linkedIn}</span>}
        </div>
      </div>

      {/* Content */}
      <div className="px-12 pb-12">
        {enabledSections.map((section) => (
          <div key={section.id}>
            {renderSection(section.type)}
          </div>
        ))}
      </div>
    </div>
  );
}
