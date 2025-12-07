'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Education } from '@/types/cv';
import { useState } from 'react';

export default function EducationForm() {
  const { cv, addEducation, updateEducation, deleteEducation } = useCVStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newEducation: Education = {
      id: generateId(),
      degree: '',
      institution: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      gpa: '',
    };
    addEducation(newEducation);
    setExpandedId(newEducation.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateEducation(id, { [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Education</h3>
          <p className="text-sm text-gray-600 mt-1">Add your educational background</p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.education.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No education added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your Education
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.education.map((edu) => (
            <div key={edu.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div
                className="bg-gray-50 px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                onClick={() => setExpandedId(expandedId === edu.id ? null : edu.id)}
              >
                <div className="flex items-center space-x-3">
                  <GripVertical className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{edu.degree || 'Degree'}</p>
                    <p className="text-sm text-gray-600">{edu.institution || 'Institution'}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteEducation(edu.id);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {expandedId === edu.id && (
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Degree *</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => handleUpdate(edu.id, 'degree', e.target.value)}
                      placeholder="Bachelor of Science in Computer Science"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Institution *</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => handleUpdate(edu.id, 'institution', e.target.value)}
                      placeholder="University of Technology"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Location</label>
                    <input
                      type="text"
                      value={edu.location}
                      onChange={(e) => handleUpdate(edu.id, 'location', e.target.value)}
                      placeholder="Boston, MA"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Start Date</label>
                      <input
                        type="month"
                        value={edu.startDate}
                        onChange={(e) => handleUpdate(edu.id, 'startDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">End Date</label>
                      <input
                        type="month"
                        value={edu.endDate}
                        onChange={(e) => handleUpdate(edu.id, 'endDate', e.target.value)}
                        disabled={edu.current}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`current-${edu.id}`}
                      checked={edu.current}
                      onChange={(e) => handleUpdate(edu.id, 'current', e.target.checked)}
                      className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`current-${edu.id}`} className="text-sm text-gray-700">
                      Currently studying here
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">GPA (Optional)</label>
                    <input
                      type="text"
                      value={edu.gpa || ''}
                      onChange={(e) => handleUpdate(edu.id, 'gpa', e.target.value)}
                      placeholder="3.8/4.0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      value={edu.description}
                      onChange={(e) => handleUpdate(edu.id, 'description', e.target.value)}
                      placeholder="Relevant coursework, achievements, honors..."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    />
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
