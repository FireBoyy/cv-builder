'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Project } from '@/types/cv';
import { useState } from 'react';

export default function ProjectsForm() {
  const { cv, addProject, updateProject, deleteProject } = useCVStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newProject: Project = {
      id: generateId(),
      name: '',
      description: '',
      url: '',
      startDate: '',
      endDate: '',
      current: false,
      technologies: [],
    };
    addProject(newProject);
    setExpandedId(newProject.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateProject(id, { [field]: value });
  };

  const handleTechnologiesChange = (id: string, value: string) => {
    const technologies = value.split(',').map(t => t.trim()).filter(t => t);
    updateProject(id, { technologies });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Projects</h3>
          <p className="text-sm text-gray-600 mt-1">Showcase your personal or professional projects</p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.projects.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No projects added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your First Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.projects.map((project) => (
            <div key={project.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div
                className="bg-gray-50 px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
              >
                <div className="flex items-center space-x-3">
                  <GripVertical className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{project.name || 'Project Name'}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteProject(project.id);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {expandedId === project.id && (
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Project Name *</label>
                    <input
                      type="text"
                      value={project.name}
                      onChange={(e) => handleUpdate(project.id, 'name', e.target.value)}
                      placeholder="E-commerce Platform"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                      value={project.description}
                      onChange={(e) => handleUpdate(project.id, 'description', e.target.value)}
                      placeholder="Brief description of the project..."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Project URL</label>
                    <input
                      type="url"
                      value={project.url || ''}
                      onChange={(e) => handleUpdate(project.id, 'url', e.target.value)}
                      placeholder="https://github.com/username/project"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Start Date</label>
                      <input
                        type="month"
                        value={project.startDate}
                        onChange={(e) => handleUpdate(project.id, 'startDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">End Date</label>
                      <input
                        type="month"
                        value={project.endDate}
                        onChange={(e) => handleUpdate(project.id, 'endDate', e.target.value)}
                        disabled={project.current}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={`current-${project.id}`}
                      checked={project.current}
                      onChange={(e) => handleUpdate(project.id, 'current', e.target.checked)}
                      className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label htmlFor={`current-${project.id}`} className="text-sm text-gray-700">
                      Currently working on this
                    </label>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Technologies</label>
                    <input
                      type="text"
                      value={project.technologies?.join(', ') || ''}
                      onChange={(e) => handleTechnologiesChange(project.id, e.target.value)}
                      placeholder="React, Node.js, MongoDB (comma separated)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
