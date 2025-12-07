'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FileText, Zap, Download, Layout, Globe, Shield } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  const features = [
    {
      icon: <Layout className="w-8 h-8" />,
      title: 'Multiple Templates',
      description: 'Choose from professional, modern, creative, and minimal templates'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-time Preview',
      description: 'See changes instantly as you edit your CV'
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: 'Export to PDF',
      description: 'Download your CV in high-quality PDF format'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'All Sections',
      description: 'Work experience, education, skills, languages, certificates, and more'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Drag & Drop',
      description: 'Reorder sections and entries with easy drag and drop'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Auto-Save',
      description: 'Your work is automatically saved in your browser'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold text-gray-900">CV Builder Pro</span>
            </div>
            <button
              onClick={() => router.push('/editor')}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Create Your Perfect
            <span className="text-primary-600"> Professional CV</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Build a stunning CV in minutes with our powerful editor. Choose from multiple templates,
            customize every detail, and download as PDF. All features like cv.se and more!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/editor')}
              className="px-8 py-4 bg-primary-600 text-white text-lg rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Start Building Now
            </button>
            <button
              onClick={() => router.push('/templates')}
              className="px-8 py-4 bg-white text-primary-600 text-lg rounded-lg hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl border-2 border-primary-600"
            >
              View Templates
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Everything You Need to Create a Professional CV
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-primary-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your Professional CV?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of professionals who created their perfect CV with our builder
          </p>
          <button
            onClick={() => router.push('/editor')}
            className="px-8 py-4 bg-white text-primary-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Create Your CV Now - It's Free!
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 CV Builder Pro. Built with Next.js and React. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
