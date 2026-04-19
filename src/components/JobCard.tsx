import React from 'react';
import { Job } from '../types';
import { Briefcase, Building, MapPin, Calendar, X } from 'lucide-react';

interface JobCardProps {
  job: Job;
  isSelected: boolean;
  onSelect: (job: Job) => void;
  onClose?: () => void;
  isCompact?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({ 
  job, 
  isSelected, 
  onSelect, 
  onClose,
  isCompact = false 
}) => {
  if (isCompact) {
    return (
      <div
        onClick={() => onSelect(job)}
        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-lg ${
          isSelected 
            ? 'border-blue-500 bg-blue-50 shadow-md' 
            : 'border-gray-200 bg-white hover:border-gray-300'
        }`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{job.title}</h3>
            <p className="text-sm text-gray-600">{job.company}</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>{job.location}</span>
              <span className="mx-1">•</span>
              <span>{job.experienceLevel}</span>
            </div>
          </div>
          {onClose && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Briefcase className="w-5 h-5" />
              <span className="text-blue-100 text-sm font-medium">{job.experienceLevel} Position</span>
            </div>
            <h2 className="text-2xl font-bold mb-1">{job.title}</h2>
            <div className="flex items-center gap-4 text-blue-100 text-sm">
              <div className="flex items-center gap-1">
                <Building className="w-4 h-4" />
                <span>{job.company}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{job.location}</span>
              </div>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Experience Level
          </h4>
          <p className="text-gray-600">{job.minYears} - {job.maxYears} years</p>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Required Skills</h4>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Preferred Skills</h4>
          <div className="flex flex-wrap gap-2">
            {job.preferredSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
          <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>
        </div>
      </div>
    </div>
  );
};
