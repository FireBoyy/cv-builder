'use client';

import { useCVStore } from '@/store/cvStore';
import { generateId } from '@/lib/utils';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Certificate } from '@/types/cv';
import { useState } from 'react';

export default function CertificatesForm() {
  const { cv, addCertificate, updateCertificate, deleteCertificate } = useCVStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newCertificate: Certificate = {
      id: generateId(),
      name: '',
      issuer: '',
      date: '',
      expiryDate: '',
      credentialId: '',
      url: '',
    };
    addCertificate(newCertificate);
    setExpandedId(newCertificate.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateCertificate(id, { [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Certificates</h3>
          <p className="text-sm text-gray-600 mt-1">Add your certifications and licenses</p>
        </div>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>

      {cv.certificates.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p className="text-gray-600 mb-4">No certificates added yet</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add a Certificate
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cv.certificates.map((cert) => (
            <div key={cert.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <div
                className="bg-gray-50 px-4 py-3 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                onClick={() => setExpandedId(expandedId === cert.id ? null : cert.id)}
              >
                <div className="flex items-center space-x-3">
                  <GripVertical className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{cert.name || 'Certificate Name'}</p>
                    <p className="text-sm text-gray-600">{cert.issuer || 'Issuing Organization'}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteCertificate(cert.id);
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {expandedId === cert.id && (
                <div className="p-4 space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Certificate Name *</label>
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) => handleUpdate(cert.id, 'name', e.target.value)}
                      placeholder="AWS Certified Solutions Architect"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Issuing Organization *</label>
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => handleUpdate(cert.id, 'issuer', e.target.value)}
                      placeholder="Amazon Web Services"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Issue Date *</label>
                      <input
                        type="month"
                        value={cert.date}
                        onChange={(e) => handleUpdate(cert.id, 'date', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                      <input
                        type="month"
                        value={cert.expiryDate || ''}
                        onChange={(e) => handleUpdate(cert.id, 'expiryDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Credential ID</label>
                    <input
                      type="text"
                      value={cert.credentialId || ''}
                      onChange={(e) => handleUpdate(cert.id, 'credentialId', e.target.value)}
                      placeholder="ABC123XYZ"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Certificate URL</label>
                    <input
                      type="url"
                      value={cert.url || ''}
                      onChange={(e) => handleUpdate(cert.id, 'url', e.target.value)}
                      placeholder="https://..."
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
