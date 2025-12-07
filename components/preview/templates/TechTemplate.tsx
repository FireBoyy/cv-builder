'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';
import { Mail, Phone, MapPin, Linkedin, Globe, Code, Terminal } from 'lucide-react';

interface TemplateProps {
  cv: CVData;
}

export default function TechTemplate({ cv }: TemplateProps) {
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
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-3">
                <Code className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-800">About Me</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">{professionalSummary}</p>
            </div>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-800">Work Experience</h2>
            </div>
            <div className="space-y-6">
              {workExperience.map((exp, index) => (
                <div key={exp.id} className="relative">
                  {index !== workExperience.length - 1 && (
                    <div className="absolute left-6 top-12 bottom-0 w-px bg-blue-200"></div>
                  )}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-gray-900 text-lg">{exp.position}</h3>
                          <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                          </span>
                        </div>
                        <div className="text-gray-700 font-medium mb-2">
                          {exp.company} {exp.location && `• ${exp.location}`}
                        </div>
                        {exp.description && (
                          <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-purple-600" />
              <h2 className="text-xl font-bold text-gray-800">Projects</h2>
            </div>
            <div className="grid gap-4">
              {projects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900">{project.name}</h3>
                    {project.url && (
                      <a href={project.url} className="text-blue-600 hover:text-blue-800 text-sm">
                        View Project →
                      </a>
                    )}
                  </div>
                  {project.technologies && (
                    <div className="mb-2">
                      <div className="flex flex-wrap gap-1">
                        {(Array.isArray(project.technologies) 
                          ? project.technologies 
                          : String(project.technologies).split(',')
                        ).map((tech, index) => (
                          <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                            {String(tech).trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {project.description && (
                    <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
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
            <h2 className="text-xl font-bold text-gray-800 mb-4">Technical Skills</h2>
            <div className="grid grid-cols-2 gap-3">
              {skills.map((skill) => (
                <div key={skill.id} className="bg-gradient-to-r from-gray-50 to-blue-50 p-3 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{skill.name}</span>
                    <span className="text-sm text-blue-600 font-semibold">{skill.level}</span>
                  </div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ 
                        width: String(skill.level) === 'Expert' ? '100%' : 
                               String(skill.level) === 'Advanced' ? '80%' : 
                               String(skill.level) === 'Intermediate' ? '60%' : '40%' 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        if (education.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Education</h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                      <div className="text-gray-700 font-medium">{edu.institution}</div>
                      {edu.location && <div className="text-gray-600">{edu.location}</div>}
                    </div>
                    <span className="text-sm text-purple-600 bg-purple-50 px-2 py-1 rounded">
                      {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </span>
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
            <h2 className="text-xl font-bold text-gray-800 mb-4">Languages</h2>
            <div className="grid grid-cols-2 gap-3">
              {languages.map((lang) => (
                <div key={lang.id} className="bg-gradient-to-r from-green-50 to-teal-50 p-3 rounded-lg border border-green-200">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{lang.name}</span>
                    <span className="text-sm text-teal-600 font-semibold">{lang.level}</span>
                  </div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full"
                      style={{ 
                        width: String(lang.level) === 'Native' ? '100%' :
                               String(lang.level) === 'Fluent' ? '90%' : 
                               String(lang.level) === 'Conversational' ? '70%' : 
                               String(lang.level) === 'Basic' ? '50%' : '60%'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Certifications</h2>
            <div className="grid gap-4">
              {certificates.map((cert) => (
                <div key={cert.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-gradient-to-r from-yellow-50 to-orange-50">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-orange-600 bg-orange-100 px-2 py-1 rounded">
                      {formatDate(cert.date)}
                    </span>
                  </div>
                  <div className="text-gray-700 font-medium">{cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'references':
        if (references.length === 0) return null;
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">References</h2>
            <div className="grid grid-cols-2 gap-4">
              {references.map((ref) => (
                <div key={ref.id} className="bg-gradient-to-br from-gray-50 to-blue-50 border border-gray-200 rounded-lg p-4">
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <div className="text-gray-700 font-medium">{ref.position}</div>
                  <div className="text-gray-600">{ref.company}</div>
                  <div className="text-sm text-gray-600 mt-3 space-y-1">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      <span>{ref.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3 h-3" />
                      <span>{ref.phone}</span>
                    </div>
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
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12">
        <div className="flex items-center gap-6">
          {personalInfo.profileImage && (
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">
              {personalInfo.firstName} {personalInfo.lastName}
            </h1>
            <div className="text-xl text-blue-100 mb-4">Software Developer</div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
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
                  <span className="truncate">{personalInfo.linkedIn}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center gap-2 contact-info">
                  <Globe className="w-4 h-4" />
                  <span className="truncate">{personalInfo.website}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-12 pb-16 bg-gray-50">
        {enabledSections.map((section) => (
          <div key={section.id} className="cv-section">
            {renderSection(section.type)}
          </div>
        ))}
      </div>
    </div>
  );
}