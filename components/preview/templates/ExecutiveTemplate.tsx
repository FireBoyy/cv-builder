'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from 'lucide-react';

interface TemplateProps {
  cv: CVData;
}

export default function ExecutiveTemplate({ cv }: TemplateProps) {
  const { personalInfo, professionalSummary, workExperience, education, skills, languages, certificates, projects, references, sections } = cv;
  
  const enabledSections = sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);

  const renderSection = (sectionType: string) => {
    switch (sectionType) {
      case 'personalInfo':
        return null; // Rendered in header
      
      case 'summary':
        if (!professionalSummary) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Executive Summary
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">{professionalSummary}</p>
            </div>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Professional Experience
              </h2>
              <div className="space-y-6">
                {workExperience.map((exp) => (
                  <div key={exp.id} className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                      <span className="text-sm text-gray-600 font-medium bg-white px-3 py-1 rounded">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <div className="text-lg font-semibold text-gray-700 mb-3">
                      {exp.company} {exp.location && `• ${exp.location}`}
                    </div>
                    {exp.description && (
                      <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'education':
        if (education.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Education
              </h2>
              <div className="grid gap-4">
                {education.map((edu) => (
                  <div key={edu.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                        <div className="text-gray-700 font-medium">{edu.institution}</div>
                        {edu.location && <div className="text-gray-600">{edu.location}</div>}
                      </div>
                      <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                        {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'skills':
        if (skills.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Core Competencies
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div key={skill.id} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{skill.name}</span>
                      <span className="text-sm text-gray-600">{skill.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Languages
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <div key={lang.id} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{lang.name}</span>
                      <span className="text-sm text-gray-600">{lang.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Certifications
              </h2>
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div key={cert.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{cert.name}</h3>
                        <div className="text-gray-700 font-medium">{cert.issuer}</div>
                      </div>
                      <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded">
                        {formatDate(cert.date)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                Key Projects
              </h2>
              <div className="space-y-6">
                {projects.map((project) => (
                  <div key={project.id} className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                    {project.technologies && (
                      <div className="text-sm text-gray-600 mb-3 font-medium">
                        Technologies: {Array.isArray(project.technologies) 
                          ? project.technologies.join(', ') 
                          : project.technologies}
                      </div>
                    )}
                    {project.description && (
                      <p className="text-gray-600 leading-relaxed mb-3">{project.description}</p>
                    )}
                    {project.url && (
                      <div className="text-sm">
                        <strong>Project URL:</strong> <span className="text-blue-600">{project.url}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'references':
        if (references.length === 0) return null;
        return (
          <div className="mb-8">
            <div className="border-l-4 border-gray-800 pl-4">
              <h2 className="text-xl font-bold mb-4 text-gray-800 uppercase tracking-wide">
                References
              </h2>
              <div className="grid grid-cols-2 gap-6">
                {references.map((ref) => (
                  <div key={ref.id} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900">{ref.name}</h3>
                    <div className="text-gray-700 font-medium">{ref.position}</div>
                    <div className="text-gray-600">{ref.company}</div>
                    <div className="text-sm text-gray-600 mt-3">
                      <div>📧 {ref.email}</div>
                      <div>📞 {ref.phone}</div>
                    </div>
                  </div>
                ))}
              </div>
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
      <div className="bg-gray-900 text-white p-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-2">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <div className="text-xl text-gray-300 mb-6">Executive Professional</div>
          
          <div className="flex justify-center flex-wrap gap-6 text-sm">
            {personalInfo.email && (
              <div className="flex items-center gap-2 contact-info">
                <Mail className="w-4 h-4" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 contact-info">
                <Phone className="w-4 h-4" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {(personalInfo.city || personalInfo.country) && (
              <div className="flex items-center gap-2 contact-info">
                <MapPin className="w-4 h-4" />
                <span>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
              </div>
            )}
            {personalInfo.linkedIn && (
              <div className="flex items-center gap-2 contact-info">
                <Linkedin className="w-4 h-4" />
                <span>{personalInfo.linkedIn}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2 contact-info">
                <Globe className="w-4 h-4" />
                <span>{personalInfo.website}</span>
              </div>
            )}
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