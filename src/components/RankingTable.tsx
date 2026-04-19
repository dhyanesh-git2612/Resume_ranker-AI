import React, { useState } from 'react';
import { Resume, ResumeScore } from '../types';
import { Trophy, TrendingUp, TrendingDown, ChevronUp, ChevronDown, GripVertical } from 'lucide-react';

interface RankingTableProps {
  resumes: Resume[];
  scores: ResumeScore[];
  onReorder?: (newOrder: string[]) => void;
}

export const RankingTable: React.FC<RankingTableProps> = ({ resumes, scores, onReorder }) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof ResumeScore; direction: 'asc' | 'desc' } | null>(null);

  const sortedScores = React.useMemo(() => {
    if (!sortConfig) return scores;
    
    return [...scores].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [scores, sortConfig]);

  const handleSort = (key: keyof ResumeScore) => {
    setSortConfig(current => ({
      key,
      direction: current?.key === key && current.direction === 'desc' ? 'asc' : 'desc',
    }));
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    const newScores = [...sortedScores];
    const draggedItem = newScores[draggedIndex];
    newScores.splice(draggedIndex, 1);
    newScores.splice(index, 0, draggedItem);
    
    // Update ranks
    newScores.forEach((score, idx) => {
      score.rank = idx + 1;
    });
    
    setDraggedIndex(index);
    onReorder?.(newScores.map(s => s.resumeId));
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-700';
    if (score >= 60) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Trophy className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Trophy className="w-5 h-5 text-amber-600" />;
    return <span className="text-gray-600 font-semibold">#{rank}</span>;
  };

  const SortIcon = ({ column }: { column: keyof ResumeScore }) => {
    if (sortConfig?.key !== column) {
      return <span className="w-4 h-4 opacity-30">↕</span>;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4" />
      : <ChevronDown className="w-4 h-4" />;
  };

  const resumeMap = new Map(resumes.map(r => [r.id, r]));

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-bold text-gray-900">Candidate Rankings</h3>
        <p className="text-sm text-gray-500 mt-1">Drag to reorder candidates manually</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <button onClick={() => handleSort('rank')} className="flex items-center gap-1 hover:text-gray-700">
                  Rank
                  <SortIcon column="rank" />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <button onClick={() => handleSort('resumeId')} className="flex items-center gap-1 hover:text-gray-700">
                  Candidate
                  <SortIcon column="resumeId" />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <button onClick={() => handleSort('relevanceScore')} className="flex items-center gap-1 hover:text-gray-700">
                  Score
                  <SortIcon column="relevanceScore" />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Experience
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Skills Match
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Reorder
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedScores.map((score, index) => {
              const resume = resumeMap.get(score.resumeId);
              if (!resume) return null;

              return (
                <tr
                  key={score.resumeId}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  className={`hover:bg-gray-50 transition-colors ${
                    draggedIndex === index ? 'opacity-50' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {getRankBadge(score.rank)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{resume.name}</div>
                      <div className="text-sm text-gray-500">{resume.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(score.relevanceScore)}`}>
                      {score.relevanceScore}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {resume.yearsOfExperience} years
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-green-600 font-medium">{score.matchingSkills.length}</span>
                      <span className="text-gray-400">/</span>
                      <span className="text-gray-600">{score.matchingSkills.length + score.missingSkills.length}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {score.locationMatch ? (
                      <span className="flex items-center gap-1 text-sm text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        Match
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-sm text-orange-600">
                        <TrendingDown className="w-4 h-4" />
                        Different
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <GripVertical className="w-5 h-5 text-gray-400 mx-auto cursor-grab hover:text-gray-600" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {sortedScores.length === 0 && (
        <div className="p-12 text-center">
          <div className="text-gray-400 text-lg mb-2">No candidates ranked yet</div>
          <p className="text-gray-500 text-sm">Select a job description and import resumes to get started</p>
        </div>
      )}
    </div>
  );
};
