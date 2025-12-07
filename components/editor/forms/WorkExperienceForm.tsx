'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { WorkExperience } from '@/types/cv';
import { useState } from 'react';

export default function WorkExperienceForm() {
  const { cv, addWorkExperience, updateWorkExperience, deleteWorkExperience } = useCVStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newExperience: WorkExperience = {
      id: generateId(),
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    addWorkExperience(newExperience);
    setExpandedId(newExperience.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateWorkExperience(id, { [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
          <p className="text-sm text-gray-600 mt-1">
            Add your professional work history
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.workExperience.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No work experience added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your First Position
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.workExperience.map((experience) => (
            <div
              key={experience.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              {/* Header */}
              <div
                className="bg-gray-50 px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                onClick={() => setExpandedId(expandedId === experience.id ? null : experience.id)}
              >
                <div className="flex items-center space-x-3">
                  <GripVertical className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {experience.position || 'Position Title'}
                    </p>
                    <p className="text-sm text-gray-600">
                      {experience.company || 'Company Name'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteWorkExperience(experience.id);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              {expandedId === experience.id && (
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Position Title *</label>
                    <input
                      type="text"
                      value={experience.position}
                      onChange={(e) => handleUpdate(experience.id, 'position', e.target.value)}
                      placeholder="Senior Software Engineer"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Company *</label>
                    <input
                      type="text"
                      value={experience.company}
                      onChange={(e) => handleUpdate(experience.id, 'company', e.target.value)}
                      placeholder="Tech Corp Inc."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Location</label>
                    <input
                      type="text"
                      value={experience.location}
                      onChange={(e) => handleUpdate(experience.id, 'location', e.target.value)}
                      placeholder="New York, NY"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Start Date *</label>
                      <input
                        type="month"
                        value={experience.startDate}
                        onChange={(e) => handleUpdate(experience.id, 'startDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">End Date</label>
                      <input
                        type="month"
                        value={experience.endDate}
                        onChange={(e) => handleUpdate(experience.id, 'endDate', e.target.value)}
                        disabled={experience.current}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`current-${experience.id}`}
                      checked={experience.current}
                      onChange={(e) => handleUpdate(experience.id, 'current', e.target.checked)}
                      className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`current-${experience.id}`} className="text-sm text-gray-700">
                      I currently work here
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      value={experience.description}
                      onChange={(e) => handleUpdate(experience.id, 'description', e.target.value)}
                      placeholder="• Led development of scalable microservices architecture&#10;• Mentored junior developers and conducted code reviews&#10;• Improved application performance by 40%"
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    />
                    <p className="text-xs text-gray-500">Use bullet points for better readability</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
