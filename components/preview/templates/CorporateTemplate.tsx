'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface TemplateProps {
  cv: CVData;
}

export default function CorporateTemplate({ cv }: TemplateProps) {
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
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify">{professionalSummary}</p>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="space-y-6">
              {workExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-600 font-medium">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-blue-700 font-semibold mb-3">
                    {exp.company} {exp.location && `| ${exp.location}`}
                  </div>
                  {exp.description && (
                    <p className="text-gray-600 leading-relaxed text-justify">{exp.description}</p>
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
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              EDUCATION
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <div className="text-blue-700 font-medium">{edu.institution}</div>
                      {edu.location && <div className="text-gray-600">{edu.location}</div>}
                    </div>
                    <span className="text-sm text-gray-600">
                      {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </span>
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
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              KEY COMPETENCIES
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="text-center">
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <div className="font-semibold text-gray-900">{skill.name}</div>
                    <div className="text-sm text-blue-700">{skill.level}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              LANGUAGES
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {languages.map((lang) => (
                <div key={lang.id} className="text-center">
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <div className="font-semibold text-gray-900">{lang.name}</div>
                    <div className="text-sm text-blue-700">{lang.level}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              PROFESSIONAL CERTIFICATIONS
            </h2>
            <div className="space-y-4">
              {certificates.map((cert) => (
                <div key={cert.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-gray-600 font-medium">
                      {formatDate(cert.date)}
                    </span>
                  </div>
                  <div className="text-blue-700 font-medium">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              KEY PROJECTS & ACHIEVEMENTS
            </h2>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                  {project.technologies && (
                    <div className="text-blue-700 font-medium mb-3">
                      Technologies: {Array.isArray(project.technologies) 
                        ? project.technologies.join(', ') 
                        : project.technologies}
                    </div>
                  )}
                  {project.description && (
                    <p className="text-gray-600 leading-relaxed text-justify mb-2">{project.description}</p>
                  )}
                  {project.url && (
                    <div className="text-sm text-blue-600">
                      <strong>Project URL:</strong> {project.url}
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
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-900 border-b-3 border-blue-900 pb-2">
              PROFESSIONAL REFERENCES
            </h2>
            <div className="grid grid-cols-2 gap-6">
              {references.map((ref) => (
                <div key={ref.id}>
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <div className="text-blue-700 font-medium">{ref.position}</div>
                  <div className="text-gray-600">{ref.company}</div>
                  <div className="text-sm text-gray-600 mt-2 space-y-1">
                    <div>Email: {ref.email}</div>
                    <div>Phone: {ref.phone}</div>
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
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-xl mb-6">Business Professional</div>
          
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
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
                  <span className="truncate">{personalInfo.linkedIn}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center justify-center gap-2 contact-info">
                  <Globe className="w-4 h-4" />
                  <span className="truncate">{personalInfo.website}</span>
                </div>
              )}
            </div>
          </div>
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