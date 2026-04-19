import React from 'react';
import { ResumeScore } from '../types';
import { TrendingDown, CheckCircle, XCircle, Target } from 'lucide-react';

interface ScorePanelProps {
  score: ResumeScore;
  resumeName: string;
}

export const ScorePanel: React.FC<ScorePanelProps> = ({ score, resumeName }) => {
  const getScoreGrade = (score: number) => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600', label: 'Exceptional' };
    if (score >= 80) return { grade: 'A', color: 'text-green-500', label: 'Excellent' };
    if (score >= 70) return { grade: 'B+', color: 'text-green-400', label: 'Very Good' };
    if (score >= 60) return { grade: 'B', color: 'text-yellow-500', label: 'Good' };
    if (score >= 50) return { grade: 'C', color: 'text-orange-500', label: 'Fair' };
    return { grade: 'D', color: 'text-red-500', label: 'Poor' };
  };

  const { grade, color, label } = getScoreGrade(score.relevanceScore);

  const getProgressBarColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-1">{resumeName}</h3>
            <p className="text-indigo-100 text-sm">Rank #{score.rank} of candidates</p>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold ${color}`}>{score.relevanceScore}</div>
            <div className="text-indigo-100 text-sm">Relevance Score</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Grade Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center`}>
              <span className={`text-2xl font-bold ${color}`}>{grade}</span>
            </div>
            <div>
              <div className="font-semibold text-gray-900">{label}</div>
              <div className="text-sm text-gray-500">Overall Assessment</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Experience Match</div>
            <div className="font-semibold text-gray-900">{score.experienceMatch}%</div>
          </div>
        </div>

        {/* Experience Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Experience Alignment</span>
            <span className="font-medium text-gray-900">{score.experienceMatch}%</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${getProgressBarColor(score.experienceMatch)} transition-all duration-500`}
              style={{ width: `${score.experienceMatch}%` }}
            />
          </div>
        </div>

        {/* Location Match */}
        <div className="mb-6 flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          {score.locationMatch ? (
            <>
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <div className="font-medium text-gray-900">Location Match</div>
                <div className="text-sm text-gray-500">Candidate location aligns with job requirements</div>
              </div>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 text-orange-500" />
              <div>
                <div className="font-medium text-gray-900">Location Mismatch</div>
                <div className="text-sm text-gray-500">Consider remote work or relocation</div>
              </div>
            </>
          )}
        </div>

        {/* Matching Skills */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-green-600" />
            <h4 className="font-semibold text-gray-900">Matching Skills ({score.matchingSkills.length})</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {score.matchingSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center gap-1"
              >
                <CheckCircle className="w-3 h-3" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Skills */}
        {score.missingSkills.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <XCircle className="w-4 h-4 text-red-500" />
              <h4 className="font-semibold text-gray-900">Missing Skills ({score.missingSkills.length})</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {score.missingSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium flex items-center gap-1"
                >
                  <TrendingDown className="w-3 h-3" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* AI Summary */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-1">AI Assessment</h4>
              <p className="text-sm text-blue-800 leading-relaxed">{score.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
