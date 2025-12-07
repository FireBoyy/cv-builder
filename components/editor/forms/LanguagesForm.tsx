'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';
import { Language } from '@/types/cv';

export default function LanguagesForm() {
  const { cv, addLanguage, updateLanguage, deleteLanguage } = useCVStore();

  const handleAdd = () => {
    const newLanguage: Language = {
      id: generateId(),
      name: '',
      level: 'Intermediate',
    };
    addLanguage(newLanguage);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateLanguage(id, { [field]: value });
  };

  const languageLevels = ['Basic', 'Intermediate', 'Fluent', 'Native'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Languages</h3>
          <p className="text-sm text-gray-600 mt-1">Add languages you speak</p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.languages.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No languages added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add a Language
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.languages.map((language) => (
            <div key={language.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Language *</label>
                    <input
                      type="text"
                      value={language.name}
                      onChange={(e) => handleUpdate(language.id, 'name', e.target.value)}
                      placeholder="English, Spanish, French..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Proficiency Level *</label>
                    <select
                      value={language.level}
                      onChange={(e) => handleUpdate(language.id, 'level', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {languageLevels.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => deleteLanguage(language.id)}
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
