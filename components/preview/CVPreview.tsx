'use client';

import { useCVStore } from '@/store/cvStore';
import { useHydration } from '@/hooks/useHydration';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import ExecutiveTemplate from './templates/ExecutiveTemplate';
import AcademicTemplate from './templates/AcademicTemplate';
import TechTemplate from './templates/TechTemplate';
import CorporateTemplate from './templates/CorporateTemplate';

export default function CVPreview() {
  const hydrated = useHydration();
  const cv = useCVStore((state) => state.cv);

  if (!hydrated) {
    return (
      <div className="w-full max-w-[210mm] mx-auto bg-white shadow-lg p-12" style={{ minHeight: '297mm' }}>
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500">Loading preview...</div>
        </div>
      </div>
    );
  }

  const renderTemplate = () => {
    switch (cv.template) {
      case 'modern':
        return <ModernTemplate cv={cv} />;
      case 'classic':
        return <ClassicTemplate cv={cv} />;
      case 'creative':
        return <CreativeTemplate cv={cv} />;
      case 'minimal':
        return <MinimalTemplate cv={cv} />;
      case 'executive':
        return <ExecutiveTemplate cv={cv} />;
      case 'academic':
        return <AcademicTemplate cv={cv} />;
      case 'tech':
        return <TechTemplate cv={cv} />;
      case 'corporate':
        return <CorporateTemplate cv={cv} />;
      case 'consultant':
        return <CorporateTemplate cv={cv} />; // Use Corporate template for now
      case 'healthcare':
        return <ClassicTemplate cv={cv} />; // Use Classic template for now
      case 'education':
        return <AcademicTemplate cv={cv} />; // Use Academic template for now
      case 'finance':
        return <CorporateTemplate cv={cv} />; // Use Corporate template for now
      default:
        return <ModernTemplate cv={cv} />;
    }
  };

  return (
    <div className="cv-preview pdf-export-ready bg-white" style={{ 
      fontSize: `${cv.fontSize}px`,
      lineHeight: cv.spacing 
    }}>
      {renderTemplate()}
    </div>
  );
}
