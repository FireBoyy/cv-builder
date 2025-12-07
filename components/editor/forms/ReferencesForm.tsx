'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Reference } from '@/types/cv';
import { useState } from 'react';

export default function ReferencesForm() {
  const { cv, addReference, updateReference, deleteReference } = useCVStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newReference: Reference = {
      id: generateId(),
      name: '',
      position: '',
      company: '',
      email: '',
      phone: '',
    };
    addReference(newReference);
    setExpandedId(newReference.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateReference(id, { [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">References</h3>
          <p className="text-sm text-gray-600 mt-1">Add professional references</p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.references.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No references added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add a Reference
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.references.map((reference) => (
            <div key={reference.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div
                className="bg-gray-50 px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                onClick={() => setExpandedId(expandedId === reference.id ? null : reference.id)}
              >
                <div className="flex items-center space-x-3">
                  <GripVertical className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{reference.name || 'Reference Name'}</p>
                    <p className="text-sm text-gray-600">{reference.position || 'Position'}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteReference(reference.id);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {expandedId === reference.id && (
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Full Name *</label>
                    <input
                      type="text"
                      value={reference.name}
                      onChange={(e) => handleUpdate(reference.id, 'name', e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Position *</label>
                    <input
                      type="text"
                      value={reference.position}
                      onChange={(e) => handleUpdate(reference.id, 'position', e.target.value)}
                      placeholder="Senior Manager"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Company *</label>
                    <input
                      type="text"
                      value={reference.company}
                      onChange={(e) => handleUpdate(reference.id, 'company', e.target.value)}
                      placeholder="Tech Corp"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Email *</label>
                    <input
                      type="email"
                      value={reference.email}
                      onChange={(e) => handleUpdate(reference.id, 'email', e.target.value)}
                      placeholder="jane.smith@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Phone *</label>
                    <input
                      type="tel"
                      value={reference.phone}
                      onChange={(e) => handleUpdate(reference.id, 'phone', e.target.value)}
                      placeholder="+1 (555) 123-4567"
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
