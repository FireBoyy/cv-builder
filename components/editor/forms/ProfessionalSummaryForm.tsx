'use client';

import { useCVStore } from '@/store/cvStore';

export default function ProfessionalSummaryForm() {
  const { cv, updateProfessionalSummary } = useCVStore();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Summary</h3>
        <p className="text-sm text-gray-600 mb-4">
          Write a brief overview of your professional background, key skills, and career objectives
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Summary</label>
        <textarea
          value={cv.professionalSummary}
          onChange={(e) => updateProfessionalSummary(e.target.value)}
          placeholder="Experienced software developer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering high-quality solutions and leading cross-functional teams..."
          rows={10}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500">
          {cv.professionalSummary.length} characters | Recommended: 300-500 characters
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 Tips for a great summary:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Keep it concise (2-4 sentences)</li>
          <li>• Highlight your most relevant skills and experience</li>
          <li>• Include quantifiable achievements when possible</li>
          <li>• Tailor it to your target role or industry</li>
          <li>• Use action words and avoid clichés</li>
        </ul>
      </div>
    </div>
  );
}
