'use client';

import { useCVStore } from '@/store/cvStore';
import { Palette, Type, Minimize2 } from 'lucide-react';

const colorSchemes = [
  { name: 'Blue', value: '#0ea5e9' },
  { name: 'Green', value: '#10b981' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Indigo', value: '#6366f1' },
];

export default function Toolbar() {
  const { cv, updateColorScheme, updateFontSize, updateSpacing } = useCVStore();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between gap-6">
        {/* Color Scheme */}
        <div className="flex items-center space-x-3">
          <Palette className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Color:</span>
          <div className="flex items-center space-x-2">
            {colorSchemes.map((scheme) => (
              <button
                key={scheme.value}
                onClick={() => updateColorScheme(scheme.value)}
                className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                  cv.colorScheme === scheme.value ? 'border-gray-900 scale-110' : 'border-gray-300'
                }`}
                style={{ backgroundColor: scheme.value }}
                title={scheme.name}
              />
            ))}
          </div>
        </div>

        {/* Font Size */}
        <div className="flex items-center space-x-3">
          <Type className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Font Size:</span>
          <select
            value={cv.fontSize}
            onChange={(e) => updateFontSize(Number(e.target.value))}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value={12}>Small</option>
            <option value={14}>Medium</option>
            <option value={16}>Large</option>
          </select>
        </div>

        {/* Spacing */}
        <div className="flex items-center space-x-3">
          <Minimize2 className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Spacing:</span>
          <select
            value={cv.spacing}
            onChange={(e) => updateSpacing(Number(e.target.value))}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value={0.8}>Compact</option>
            <option value={1}>Normal</option>
            <option value={1.2}>Relaxed</option>
          </select>
        </div>
      </div>
    </div>
  );
}
