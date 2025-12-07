'use client';

import { CVData } from '@/types/cv';
import { formatDate } from '@/lib/utils';

interface TemplateProps {
  cv: CVData;
}

export default function CreativeTemplate({ cv }: TemplateProps) {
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
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>About Me</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-5">{professionalSummary}</p>
          </div>
        );

      case 'workExperience':
        if (workExperience.length === 0) return null;
        return (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>Experience</h2>
            </div>
            <div className="space-y-5 ml-5">
              {workExperience.map((exp, idx) => (
                <div key={exp.id} className="relative pl-6">
                  <div 
                    className="absolute left-0 top-2 w-3 h-3 rounded-full"
                    style={{ backgroundColor: cv.colorScheme }}
                  ></div>
                  <div className="flex justify-between items-start mb-1 flex-wrap gap-2">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{exp.position}</h3>
                      <div className="font-medium" style={{ color: cv.colorScheme }}>
                        {exp.company}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 font-medium">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </div>
                      {exp.location && (
                        <div className="text-sm text-gray-500">{exp.location}</div>
                      )}
                    </div>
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
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>Education</h2>
            </div>
            <div className="space-y-5 ml-5">
              {education.map((edu) => (
                <div key={edu.id} className="relative pl-6">
                  <div 
                    className="absolute left-0 top-2 w-3 h-3 rounded-full"
                    style={{ backgroundColor: cv.colorScheme }}
                  ></div>
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{edu.degree}</h3>
                      <div className="font-medium" style={{ color: cv.colorScheme }}>
                        {edu.institution}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 font-medium">
                        {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                      </div>
                      {edu.location && (
                        <div className="text-sm text-gray-500">{edu.location}</div>
                      )}
                    </div>
                  </div>
                  {edu.gpa && (
                    <div className="text-gray-600 mt-1">GPA: {edu.gpa}</div>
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
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>Skills</h2>
            </div>
            <div className="flex flex-wrap gap-2 ml-5">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="px-4 py-2 rounded-full font-medium text-white"
                  style={{ backgroundColor: cv.colorScheme }}
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (languages.length === 0) return null;
        return (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>Languages</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 ml-5">
              {languages.map((lang) => (
                <div key={lang.id} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cv.colorScheme }}></div>
                  <span className="font-medium text-gray-900">{lang.name}</span>
                  <span className="text-sm text-gray-600">({lang.level})</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (certificates.length === 0) return null;
        return (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>Certifications</h2>
            </div>
            <div className="space-y-3 ml-5">
              {certificates.map((cert) => (
                <div key={cert.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900">{cert.name}</h3>
                    <div className="text-gray-700">{cert.issuer}</div>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">{formatDate(cert.date)}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (projects.length === 0) return null;
        return (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>Projects</h2>
            </div>
            <div className="space-y-4 ml-5">
              {projects.map((project) => (
                <div key={project.id}>
                  <h3 className="font-bold text-lg text-gray-900">{project.name}</h3>
                  {project.description && (
                    <p className="text-gray-600 mt-1">{project.description}</p>
                  )}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 rounded-full font-medium"
                          style={{ 
                            backgroundColor: cv.colorScheme + '20',
                            color: cv.colorScheme 
                          }}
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
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-8" style={{ backgroundColor: cv.colorScheme }}></div>
              <h2 className="text-2xl font-bold" style={{ color: cv.colorScheme }}>References</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 ml-5">
              {references.map((ref) => (
                <div key={ref.id}>
                  <h3 className="font-bold text-gray-900">{ref.name}</h3>
                  <div className="text-sm text-gray-700">{ref.position}</div>
                  <div className="text-sm text-gray-600">{ref.company}</div>
                  <div className="text-sm text-gray-600 mt-1">
                    <div>{ref.email}</div>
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
      {/* Header with Sidebar */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/3 p-8" style={{ backgroundColor: cv.colorScheme }}>
          <div className="text-center mb-6">
            {personalInfo.profileImage ? (
              <img
                src={personalInfo.profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-white/20 mx-auto"></div>
            )}
          </div>
          
          <div className="text-white space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-2 text-white/90">CONTACT</h3>
              <div className="space-y-2 text-sm">
                {personalInfo.email && <div className="break-words">{personalInfo.email}</div>}
                {personalInfo.phone && <div>{personalInfo.phone}</div>}
                {(personalInfo.city || personalInfo.country) && (
                  <div>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</div>
                )}
              </div>
            </div>
            
            {(personalInfo.linkedIn || personalInfo.website) && (
              <div>
                <h3 className="font-bold text-lg mb-2 text-white/90">LINKS</h3>
                <div className="space-y-2 text-sm break-words">
                  {personalInfo.linkedIn && <div>{personalInfo.linkedIn}</div>}
                  {personalInfo.website && <div>{personalInfo.website}</div>}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <h1 className="text-5xl font-bold mb-2" style={{ color: cv.colorScheme }}>
            {personalInfo.firstName}
          </h1>
          <h1 className="text-5xl font-bold mb-6 text-gray-900">
            {personalInfo.lastName}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 pt-0">
        {enabledSections.map((section) => (
          <div key={section.id}>
            {renderSection(section.type)}
          </div>
        ))}
      </div>
    </div>
  );
}
