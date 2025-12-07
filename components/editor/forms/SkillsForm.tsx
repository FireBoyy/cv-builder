'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';
import { Skill } from '@/types/cv';

export default function SkillsForm() {
  const { cv, addSkill, updateSkill, deleteSkill } = useCVStore();

  const handleAdd = () => {
    const newSkill: Skill = {
      id: generateId(),
      name: '',
      level: 3,
      category: '',
    };
    addSkill(newSkill);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateSkill(id, { [field]: value });
  };

  const levelLabels = ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Skills</h3>
          <p className="text-sm text-gray-600 mt-1">Add your professional skills</p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.skills.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No skills added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your First Skill
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.skills.map((skill) => (
            <div key={skill.id} className="border border-gray-200 rounded-lg p-4 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Skill Name *</label>
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => handleUpdate(skill.id, 'name', e.target.value)}
                      placeholder="React, Python, Project Management..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Category (Optional)</label>
                    <input
                      type="text"
                      value={skill.category || ''}
                      onChange={(e) => handleUpdate(skill.id, 'category', e.target.value)}
                      placeholder="Programming, Design, Management..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Proficiency Level: {levelLabels[skill.level - 1]}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={skill.level}
                      onChange={(e) => handleUpdate(skill.id, 'level', parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Beginner</span>
                      <span>Expert</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => deleteSkill(skill.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
