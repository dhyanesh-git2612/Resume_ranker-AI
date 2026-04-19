import React from 'react';
import { Resume, ResumeScore } from '../types';
import { Mail, MapPin, Briefcase, Trophy } from 'lucide-react';

interface ResumeCardProps {
  resume: Resume;
  score?: ResumeScore;
  rank?: number;
  isDraggable?: boolean;
  onDragStart?: (e: React.DragEvent) => void;
  onClick?: () => void;
  isSelected?: boolean;
}

export const ResumeCard: React.FC<ResumeCardProps> = ({ 
  resume, 
  score, 
  rank,
  isDraggable = false,
  onDragStart,
  onClick,
  isSelected = false
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-600';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Trophy className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Trophy className="w-5 h-5 text-amber-600" />;
    return <span className="w-5 h-5 flex items-center justify-center text-gray-500 font-semibold">#{rank}</span>;
  };

  const cardContent = (
    <div className={`bg-white rounded-xl border-2 transition-all duration-200 overflow-hidden ${
      isSelected 
        ? 'border-blue-500 shadow-lg scale-[1.02]' 
        : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
    }`}>
      {/* Header with score badge */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900 text-lg">{resume.name}</h3>
              {rank && rank <= 3 && getRankIcon()}
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
              <span className="flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {resume.yearsOfExperience} years
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {resume.location}
              </span>
            </div>
          </div>
          
          {score && (
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getScoreColor(score.relevanceScore)} flex items-center justify-center shadow-lg`}>
              <div className="text-center text-white">
                <span className="text-xl font-bold">{score.relevanceScore}</span>
                <span className="text-xs block">/100</span>
              </div>
            </div>
          )}
        </div>

        {/* Contact info */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Mail className="w-3 h-3" />
            {resume.email}
          </span>
        </div>

        {/* Summary */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {resume.summary}
        </p>

        {/* Skills */}
        <div className="mb-3">
          <div className="flex flex-wrap gap-1.5">
            {resume.skills.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium"
              >
                {skill}
              </span>
            ))}
            {resume.skills.length > 5 && (
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                +{resume.skills.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Match details if scored */}
        {score && (
          <div className="border-t pt-3">
            {score.missingSkills.length > 0 && (
              <div className="text-xs text-gray-500 mb-2">
                <span className="font-medium">Missing:</span> {score.missingSkills.slice(0, 2).join(', ')}
              </div>
            )}
            <div className="text-xs text-gray-500">
              <span className="font-medium">Experience Match:</span> {score.experienceMatch}%
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (isDraggable) {
    return (
      <div
        draggable
        onDragStart={onDragStart}
        className="cursor-grab active:cursor-grabbing"
      >
        {cardContent}
      </div>
    );
  }

  return (
    <div onClick={onClick} className={onClick ? 'cursor-pointer' : ''}>
      {cardContent}
    </div>
  );
};
