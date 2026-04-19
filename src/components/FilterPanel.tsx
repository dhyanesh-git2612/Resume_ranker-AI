import React from 'react';
import { FilterState } from '../types';
import { X, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  availableSkills: string[];
  availableLocations: string[];
  isOpen: boolean;
  onClose: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filter,
  onFilterChange,
  availableSkills,
  availableLocations,
  isOpen,
  onClose,
}) => {
  const toggleSkill = (skill: string) => {
    const newSkills = filter.skills.includes(skill)
      ? filter.skills.filter(s => s !== skill)
      : [...filter.skills, skill];
    onFilterChange({ ...filter, skills: newSkills });
  };

  const toggleLocation = (location: string) => {
    const newLocations = filter.locations.includes(location)
      ? filter.locations.filter(l => l !== location)
      : [...filter.locations, location];
    onFilterChange({ ...filter, locations: newLocations });
  };

  const clearFilters = () => {
    onFilterChange({
      minScore: 0,
      skills: [],
      experienceRange: [0, 20],
      locations: [],
    });
  };

  const hasActiveFilters = filter.skills.length > 0 || 
    filter.locations.length > 0 || 
    filter.minScore > 0 ||
    filter.experienceRange[0] > 0 || 
    filter.experienceRange[1] < 20;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:relative">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 lg:hidden"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl lg:relative lg:shadow-none lg:w-full lg:h-auto lg:rounded-2xl lg:border lg:border-gray-200">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-gray-600" />
              <h3 className="font-bold text-gray-900">Filters</h3>
            </div>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear all
                </button>
              )}
              <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Minimum Score */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Minimum Score: {filter.minScore}
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={filter.minScore}
              onChange={(e) => onFilterChange({ ...filter, minScore: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>

          {/* Experience Range */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Experience: {filter.experienceRange[0]} - {filter.experienceRange[1]} years
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="30"
                value={filter.experienceRange[0]}
                onChange={(e) => onFilterChange({
                  ...filter,
                  experienceRange: [parseInt(e.target.value) || 0, filter.experienceRange[1]]
                })}
                className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <span className="text-gray-500">to</span>
              <input
                type="number"
                min="0"
                max="30"
                value={filter.experienceRange[1]}
                onChange={(e) => onFilterChange({
                  ...filter,
                  experienceRange: [filter.experienceRange[0], parseInt(e.target.value) || 30]
                })}
                className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Skills Filter */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Skills ({filter.skills.length} selected)
            </label>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {availableSkills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    filter.skills.includes(skill)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          {/* Locations Filter */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Locations ({filter.locations.length} selected)
            </label>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {availableLocations.map((location) => (
                <button
                  key={location}
                  onClick={() => toggleLocation(location)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    filter.locations.includes(location)
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filters Summary */}
          {hasActiveFilters && (
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-sm font-medium text-blue-900 mb-2">Active Filters:</div>
              <div className="flex flex-wrap gap-1">
                {filter.minScore > 0 && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    Score ≥ {filter.minScore}
                  </span>
                )}
                {(filter.experienceRange[0] > 0 || filter.experienceRange[1] < 20) && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    {filter.experienceRange[0]}-{filter.experienceRange[1]} yrs
                  </span>
                )}
                {filter.skills.map(skill => (
                  <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    {skill}
                  </span>
                ))}
                {filter.locations.map(loc => (
                  <span key={loc} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    {loc}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
