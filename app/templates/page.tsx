'use client';

import { useRouter } from 'next/navigation';
import { useCVStore } from '@/store/cvStore';
import { Check } from 'lucide-react';

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design perfect for tech and creative industries',
    category: 'Popular',
    isPremium: false,
    preview: '/templates/modern.png',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional and professional layout suitable for corporate positions',
    category: 'Traditional',
    isPremium: false,
    preview: '/templates/classic.png',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and artistic design for creative professionals and designers',
    category: 'Creative',
    isPremium: false,
    preview: '/templates/creative.png',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant with focus on content and readability',
    category: 'Minimal',
    isPremium: false,
    preview: '/templates/minimal.png',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated design for senior management and executive roles',
    category: 'Professional',
    isPremium: false,
    preview: '/templates/executive.png',
  },
  {
    id: 'academic',
    name: 'Academic',
    description: 'Structured layout ideal for researchers and academic professionals',
    category: 'Academic',
    isPremium: false,
    preview: '/templates/academic.png',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Professional design perfect for corporate and business roles',
    category: 'Professional',
    isPremium: false,
    preview: '/templates/corporate.png',
  },
  {
    id: 'tech',
    name: 'Tech',
    description: 'Modern tech-focused design for developers and IT professionals',
    category: 'Technology',
    isPremium: false,
    preview: '/templates/tech.png',
  },
  {
    id: 'consultant',
    name: 'Consultant',
    description: 'Clean professional layout ideal for consulting and advisory roles',
    category: 'Professional',
    isPremium: false,
    preview: '/templates/consultant.png',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Professional medical design for healthcare professionals',
    category: 'Healthcare',
    isPremium: false,
    preview: '/templates/healthcare.png',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Teacher-friendly design for education professionals',
    category: 'Education',
    isPremium: false,
    preview: '/templates/education.png',
  },
  {
    id: 'finance',
    name: 'Finance',
    description: 'Sophisticated design for finance and banking professionals',
    category: 'Finance',
    isPremium: false,
    preview: '/templates/finance.png',
  },
];

export default function TemplatesPage() {
  const router = useRouter();
  const { cv, updateTemplate } = useCVStore();

  const handleSelectTemplate = (templateId: string) => {
    updateTemplate(templateId);
    router.push('/editor');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Choose Your Template</h1>
              <p className="mt-1 text-gray-600">Select a professional template to get started</p>
            </div>
            <button
              onClick={() => router.push('/editor')}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Continue to Editor
            </button>
          </div>
        </div>
      </header>

      {/* Templates Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all cursor-pointer ${
                cv.template === template.id ? 'ring-4 ring-primary-500' : ''
              }`}
              onClick={() => handleSelectTemplate(template.id)}
            >
              {/* Template Preview */}
              <div className="h-80 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  {/* Placeholder for template preview */}
                  <div className="text-center">
                    <div className="text-6xl mb-2">📄</div>
                    <p className="text-sm">{template.name} Template</p>
                  </div>
                </div>
                
                {cv.template === template.id && (
                  <div className="absolute top-4 right-4 bg-primary-600 text-white p-2 rounded-full">
                    <Check className="w-6 h-6" />
                  </div>
                )}
                
              </div>

              {/* Template Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{template.name}</h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {template.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{template.description}</p>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectTemplate(template.id);
                  }}
                  className={`mt-4 w-full py-2 rounded-lg font-semibold transition-colors ${
                    cv.template === template.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {cv.template === template.id ? 'Selected' : 'Use This Template'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
