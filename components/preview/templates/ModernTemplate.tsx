'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from 'lucide-react';

interface TemplateProps {
  cv: CVData;
}

export default function ModernTemplate({ cv }: TemplateProps) {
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
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{professionalSummary}</p>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Work Experience
            </h2>
            <div className="space-y-4">
              {workExperience.map((exp) => (
                <div key={exp.id} className="border-l-2 pl-4" style={{ borderColor: cv.colorScheme }}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-gray-700 font-medium mb-2">
                    {exp.company} {exp.location && `• ${exp.location}`}
                  </div>
                  {exp.description && (
                    <p className="text-gray-600 whitespace-pre-line">{exp.description}</p>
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
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="border-l-2 pl-4" style={{ borderColor: cv.colorScheme }}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </span>
                  </div>
                  <div className="text-gray-700 font-medium mb-2">
                    {edu.institution} {edu.location && `• ${edu.location}`}
                  </div>
                  {edu.gpa && (
                    <div className="text-gray-600 mb-2">GPA: {edu.gpa}</div>
                  )}
                  {edu.description && (
                    <p className="text-gray-600 whitespace-pre-line">{edu.description}</p>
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
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Skills
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-gray-900">{skill.name}</span>
                    <span className="text-xs text-gray-600">{skill.level}/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{ 
                        width: `${(skill.level / 5) * 100}%`,
                        backgroundColor: cv.colorScheme 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Languages
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {languages.map((lang) => (
                <div key={lang.id} className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">{lang.name}</span>
                  <span className="text-sm text-gray-600 px-2 py-1 bg-gray-100 rounded">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Certificates
            </h2>
            <div className="space-y-3">
              {certificates.map((cert) => (
                <div key={cert.id}>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-gray-600">{formatDate(cert.date)}</span>
                  </div>
                  <div className="text-gray-700">{cert.issuer}</div>
                  {cert.credentialId && (
                    <div className="text-sm text-gray-600">ID: {cert.credentialId}</div>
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
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(project.startDate)} - {project.current ? 'Present' : formatDate(project.endDate)}
                    </span>
                  </div>
                  {project.description && (
                    <p className="text-gray-600 mb-2">{project.description}</p>
                  )}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 rounded"
                          style={{ backgroundColor: cv.colorScheme + '20', color: cv.colorScheme }}
                        >
                          {tech}
                        </span>
                      ))}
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
            <h2 className="text-xl font-bold mb-3" style={{ color: cv.colorScheme }}>
              References
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {references.map((ref) => (
                <div key={ref.id}>
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <div className="text-gray-700">{ref.position}</div>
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
    <div className="w-full max-w-[210mm] mx-auto bg-white shadow-lg" style={{ minHeight: '297mm' }}>
      {/* Header */}
      <div className="p-12 pb-8" style={{ backgroundColor: cv.colorScheme + '10' }}>
        <div className="flex items-start gap-6">
          {personalInfo.profileImage && (
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2" style={{ color: cv.colorScheme }}>
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            
            <div className="grid grid-cols-2 gap-2 mt-4 text-sm text-gray-700">
              {personalInfo.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" style={{ color: cv.colorScheme }} />
                  <span>{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" style={{ color: cv.colorScheme }} />
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              {(personalInfo.city || personalInfo.country) && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" style={{ color: cv.colorScheme }} />
                  <span>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
                </div>
              )}
              {personalInfo.linkedIn && (
                <div className="flex items-center gap-2 contact-info">
                  <Linkedin className="w-4 h-4" style={{ color: cv.colorScheme }} />
                  <span className="truncate">{personalInfo.linkedIn}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center gap-2 contact-info">
                  <Globe className="w-4 h-4" style={{ color: cv.colorScheme }} />
                  <span className="truncate">{personalInfo.website}</span>
                </div>
              )}
              {personalInfo.dateOfBirth && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" style={{ color: cv.colorScheme }} />
                  <span>{new Date(personalInfo.dateOfBirth).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-12 pt-8 pb-16">
        {enabledSections.map((section) => (
          <div key={section.id} className="cv-section">
            {renderSection(section.type)}
          </div>
        ))}
      </div>
    </div>
  );
}
