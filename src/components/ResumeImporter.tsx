import React, { useState, useRef } from 'react';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import { resumeService } from '../services/dataService';
import toast from 'react-hot-toast';

interface ResumeImporterProps {
  onImport: (resume: any) => void;
  onClose: () => void;
}

export const ResumeImporter: React.FC<ResumeImporterProps> = ({ onImport, onClose }) => {
  const [text, setText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [preview, setPreview] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    
    try {
      const content = await file.text();
      setText(content);
      
      // Parse the resume
      const parsed = resumeService.parseFromText(content);
      setPreview(parsed);
      toast.success(`Parsed resume for ${parsed.name}`);
    } catch (error) {
      toast.error('Failed to read file');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTextPaste = () => {
    if (!text.trim()) return;
    
    setIsProcessing(true);
    try {
      const parsed = resumeService.parseFromText(text);
      setPreview(parsed);
      toast.success(`Parsed resume for ${parsed.name}`);
    } catch (error) {
      toast.error('Failed to parse resume text');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = () => {
    if (!preview) {
      toast.error('Please parse a resume first');
      return;
    }
    
    const resume = resumeService.create(preview);
    onImport(resume);
    toast.success('Resume imported successfully!');
    onClose();
  };

  const clearAll = () => {
    setText('');
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6" />
              <h2 className="text-xl font-bold">Import Resume</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {!preview ? (
            <>
              {/* File Upload */}
              <div className="mb-6">
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  {isProcessing ? (
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-gray-600">Click to upload or drag and drop</span>
                      <span className="text-sm text-gray-500 mt-1">TXT, PDF (text only)</span>
                    </>
                  )}
                  <input
                    ref={fileInputRef}
                    id="file-upload"
                    type="file"
                    accept=".txt,.pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                    disabled={isProcessing}
                  />
                </label>
              </div>

              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-white text-sm text-gray-500">OR</span>
                </div>
              </div>

              {/* Text Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Paste Resume Text
                </label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste the resume text here..."
                  className="w-full h-40 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <button
                  onClick={handleTextPaste}
                  disabled={!text.trim() || isProcessing}
                  className="mt-3 w-full py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isProcessing ? 'Processing...' : 'Parse Resume'}
                </button>
              </div>
            </>
          ) : (
            /* Preview */
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Resume Preview</h3>
                <button
                  onClick={clearAll}
                  className="text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  Start Over
                </button>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto">
                <div className="mb-4">
                  <h4 className="font-bold text-lg text-gray-900">{preview.name}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                    <span>{preview.email}</span>
                    <span>•</span>
                    <span>{preview.location}</span>
                    <span>•</span>
                    <span>{preview.yearsOfExperience} years exp</span>
                  </div>
                </div>

                <div className="mb-3">
                  <h5 className="font-medium text-gray-700 text-sm mb-2">Skills</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {preview.skills.map((skill: string) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-700 text-sm mb-2">Summary</h5>
                  <p className="text-sm text-gray-600">{preview.summary}</p>
                </div>
              </div>

              <button
                onClick={handleImport}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors"
              >
                Import Resume
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
