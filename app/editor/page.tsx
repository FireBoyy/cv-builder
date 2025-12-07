'use client';

import { useState, useRef } from 'react';
import { useCVStore } from '@/store/cvStore';
import EditorSidebar from '@/components/editor/EditorSidebar';
import CVPreview from '@/components/preview/CVPreview';
import Toolbar from '@/components/editor/Toolbar';
import { Download, Save, Eye, EyeOff } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function EditorPage() {
  const [activeSection, setActiveSection] = useState('personal-info');
  const [previewVisible, setPreviewVisible] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const cv = useCVStore((state) => state.cv);

  const handleExportPDF = async () => {
    if (!previewRef.current) return;
    
    setIsExporting(true);
    try {
      // Enhanced canvas options for better quality
      const canvas = await html2canvas(previewRef.current, {
        scale: 3, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        allowTaint: true,
        foreignObjectRendering: true,
        removeContainer: true,
        imageTimeout: 15000,
        height: previewRef.current.scrollHeight, // Capture full content height
        width: previewRef.current.scrollWidth,   // Capture full content width
      });

      // A4 dimensions in mm
      const a4Width = 210;
      const a4Height = 297;
      const margin = 10; // 10mm margins on all sides
      const contentWidth = a4Width - (margin * 2);
      const contentHeight = a4Height - (margin * 2);
      
      // Calculate scaling to fit content within margins
      const canvasAspectRatio = canvas.width / canvas.height;
      const contentAspectRatio = contentWidth / contentHeight;
      
      let imgWidth, imgHeight;
      
      if (canvasAspectRatio > contentAspectRatio) {
        // Canvas is wider, scale by width
        imgWidth = contentWidth;
        imgHeight = contentWidth / canvasAspectRatio;
      } else {
        // Canvas is taller, scale by height
        imgHeight = contentHeight;
        imgWidth = contentHeight * canvasAspectRatio;
      }
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95); // Use JPEG with high quality for smaller file size
      
      // Center the image with margins
      const xOffset = margin + (contentWidth - imgWidth) / 2;
      const yOffset = margin + (contentHeight - imgHeight) / 2;
      
      // Check if content needs multiple pages
      const maxHeightPerPage = contentHeight;
      const totalPages = Math.ceil(imgHeight / maxHeightPerPage);
      
      if (totalPages > 1) {
        // Handle multi-page content
        for (let page = 0; page < totalPages; page++) {
          if (page > 0) {
            pdf.addPage();
          }
          
          const sourceY = page * maxHeightPerPage * (canvas.height / imgHeight);
          const sourceHeight = Math.min(maxHeightPerPage * (canvas.height / imgHeight), canvas.height - sourceY);
          const destHeight = (sourceHeight / canvas.height) * imgHeight;
          
          // Create a temporary canvas for this page
          const pageCanvas = document.createElement('canvas');
          const pageCtx = pageCanvas.getContext('2d');
          pageCanvas.width = canvas.width;
          pageCanvas.height = sourceHeight;
          
          if (pageCtx) {
            pageCtx.drawImage(canvas, 0, sourceY, canvas.width, sourceHeight, 0, 0, canvas.width, sourceHeight);
            const pageImgData = pageCanvas.toDataURL('image/jpeg', 0.95);
            pdf.addImage(pageImgData, 'JPEG', xOffset, margin, imgWidth, destHeight);
          }
        }
      } else {
        // Single page
        pdf.addImage(imgData, 'JPEG', xOffset, yOffset, imgWidth, imgHeight);
      }
      
      const fileName = `${cv.personalInfo.firstName}_${cv.personalInfo.lastName}_CV.pdf`.replace(/\s+/g, '_');
      pdf.save(fileName || 'CV.pdf');
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSave = () => {
    const dataStr = JSON.stringify(cv, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cv_backup_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between no-print">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-gray-900">CV Builder</h1>
          <span className="text-sm text-gray-500">
            Last updated: {new Date(cv.updatedAt).toLocaleString()}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setPreviewVisible(!previewVisible)}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-2"
          >
            {previewVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{previewVisible ? 'Hide' : 'Show'} Preview</span>
          </button>
          
          <button
            onClick={handleSave}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
          
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="px-4 py-2 bg-primary-600 text-white hover:bg-primary-700 rounded-lg transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor Sidebar - Made wider for better UX */}
        <div className="w-[480px] bg-white border-r border-gray-200 overflow-y-auto no-print">
          <EditorSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        </div>

        {/* Preview Area */}
        {previewVisible && (
          <div className="flex-1 overflow-auto p-8 bg-gray-100">
            <div className="max-w-4xl mx-auto">
              <Toolbar />
              <div ref={previewRef} className="mt-4">
                <CVPreview />
              </div>
            </div>
          </div>
        )}
        
        {!previewVisible && (
          <div className="flex-1 flex items-center justify-center bg-gray-100">
            <div className="text-center">
              <Eye className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Preview is hidden</p>
              <button
                onClick={() => setPreviewVisible(true)}
                className="mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Show Preview
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
