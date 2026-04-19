import React, { useState, useEffect, useMemo } from 'react';
import { Job, Resume, ResumeScore, FilterState } from './types';
import { JobCard } from './components/JobCard';
import { ResumeCard } from './components/ResumeCard';
import { ScorePanel } from './components/ScorePanel';
import { RankingTable } from './components/RankingTable';
import { FilterPanel } from './components/FilterPanel';
import { ResumeImporter } from './components/ResumeImporter';
import { JobInput } from './components/JobInput';
import { StatsCard } from './components/StatsCard';
import { mockScoreResumesAPI } from './services/scoringService';
import { filterResumes, getAllSkills, getAllLocations } from './services/dataService';
import { seedJobs, seedResumes } from './data/seedData';
import toast, { Toaster } from 'react-hot-toast';
import {
  Briefcase,
  FileText,
  Users,
  Search,
  Filter as FilterIcon,
  Plus,
  Menu,
  X,
  Sparkles,
  RefreshCw,
  ChevronRight,
  Home
} from 'lucide-react';

// Mobile menu component
const MobileMenu: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  currentView: string;
  onViewChange: (view: string) => void;
}> = ({ isOpen, onClose, currentView, onViewChange }) => {
  if (!isOpen) return null;

  const views = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'resumes', label: 'Resumes', icon: FileText },
    { id: 'rankings', label: 'Rankings', icon: Users },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-xl">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">Menu</h2>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => {
                  onViewChange(view.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  currentView === view.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{view.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

function App() {
  // State
  const [jobs, setJobs] = useState<Job[]>(seedJobs);
  const [resumes, setResumes] = useState<Resume[]>(seedResumes);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [scores, setScores] = useState<ResumeScore[]>([]);
  const [isScoring, setIsScoring] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [showJobInput, setShowJobInput] = useState(false);
  const [showResumeImporter, setShowResumeImporter] = useState(false);
  const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [filter, setFilter] = useState<FilterState>({
    minScore: 0,
    skills: [],
    experienceRange: [0, 20],
    locations: [],
  });

  // Derived data
  const availableSkills = useMemo(() => getAllSkills(), [resumes]);
  const availableLocations = useMemo(() => getAllLocations(), [resumes]);

  const filteredResumes = useMemo(() => {
    let result = resumes;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(query) ||
        r.email.toLowerCase().includes(query) ||
        r.skills.some(s => s.toLowerCase().includes(query))
      );
    }

    // Apply filter panel filters
    result = filterResumes(result, filter, scores.map(s => ({ resumeId: s.resumeId, relevanceScore: s.relevanceScore })));

    return result;
  }, [resumes, scores, searchQuery, filter]);

  const rankedResumes = useMemo(() => {
    if (!selectedJob || scores.length === 0) return [];
    return filteredResumes.filter(r => scores.some(s => s.resumeId === r.id && s.jobId === selectedJob.id));
  }, [selectedJob, scores, filteredResumes]);

  // Effects
  useEffect(() => {
    // Show toast on load
    toast.success('Welcome to ResumeRanker AI!');
  }, []);

  // Handlers
  const handleScoreResumes = async () => {
    if (!selectedJob) {
      toast.error('Please select a job description first');
      return;
    }

    setIsScoring(true);
    try {
      const result = await mockScoreResumesAPI(selectedJob, resumes);
      setScores(result.scores);
      toast.success(`Ranked ${result.scores.length} candidates!`);
    } catch (error) {
      toast.error('Failed to score resumes');
    } finally {
      setIsScoring(false);
    }
  };

  const handleReorder = (newOrder: string[]) => {
    const newScores = [...scores];
    newOrder.forEach((resumeId, index) => {
      const scoreIndex = newScores.findIndex(s => s.resumeId === resumeId && s.jobId === selectedJob?.id);
      if (scoreIndex !== -1) {
        newScores[scoreIndex].rank = index + 1;
      }
    });
    setScores(newScores);
    toast.success('Rankings updated!');
  };

  const handleJobCreate = (job: Job) => {
    setJobs([...jobs, job]);
    setSelectedJob(job);
    setCurrentView('rankings');
  };

  const handleResumeImport = (resume: Resume) => {
    setResumes([...resumes, resume]);
    toast.success('Resume added successfully!');
  };

  const handleReRank = () => {
    if (selectedJob) {
      handleScoreResumes();
    }
  };

  // Stats
  const stats = {
    totalJobs: jobs.length,
    totalResumes: resumes.length,
    avgScore: scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s.relevanceScore, 0) / scores.length) : 0,
    topCandidate: scores.length > 0 ? scores.reduce((max, s) => s.relevanceScore > max.relevanceScore ? s : max).resumeId : null,
  };

  const topCandidateResume = stats.topCandidate 
    ? resumes.find(r => r.id === stats.topCandidate)
    : null;

  // Render
  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      
      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">ResumeRanker AI</h1>
                  <p className="text-xs text-gray-500 hidden sm:block">Intelligent Candidate Ranking</p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: Home },
                { id: 'jobs', label: 'Jobs', icon: Briefcase },
                { id: 'resumes', label: 'Resumes', icon: FileText },
                { id: 'rankings', label: 'Rankings', icon: Users },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      currentView === item.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowJobInput(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Job</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Dashboard View */}
        {currentView === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="Total Jobs"
                value={stats.totalJobs}
                subtitle="Active positions"
                icon="users"
                color="blue"
              />
              <StatsCard
                title="Total Resumes"
                value={stats.totalResumes}
                subtitle="In database"
                icon="users"
                color="green"
              />
              <StatsCard
                title="Avg Score"
                value={`${stats.avgScore}%`}
                subtitle="Across all rankings"
                icon="target"
                color="purple"
              />
              <StatsCard
                title="Top Match"
                value={topCandidateResume ? topCandidateResume.name.split(' ')[0] : '-'}
                subtitle="Highest ranked"
                icon="award"
                color="orange"
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => setCurrentView('jobs')}
                  className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Browse Jobs</div>
                    <div className="text-sm text-gray-500">View all job descriptions</div>
                  </div>
                </button>

                <button
                  onClick={() => setShowResumeImporter(true)}
                  className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Import Resume</div>
                    <div className="text-sm text-gray-500">Add new candidates</div>
                  </div>
                </button>

                <button
                  onClick={() => setCurrentView('rankings')}
                  className="flex items-center gap-3 p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">View Rankings</div>
                    <div className="text-sm text-gray-500">See ranked candidates</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Recent Jobs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Recent Jobs</h2>
                <button
                  onClick={() => setCurrentView('jobs')}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View all
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {jobs.slice(0, 3).map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSelected={selectedJob?.id === job.id}
                    onSelect={(j) => {
                      setSelectedJob(j);
                      setCurrentView('rankings');
                    }}
                    isCompact
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Jobs View */}
        {currentView === 'jobs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Job Descriptions</h2>
              <button
                onClick={() => setShowJobInput(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Job
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSelected={selectedJob?.id === job.id}
                  onSelect={(j) => {
                    setSelectedJob(j);
                    setCurrentView('rankings');
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Resumes View */}
        {currentView === 'resumes' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Candidate Resumes</h2>
              <button
                onClick={() => setShowResumeImporter(true)}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Import Resume
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, email, or skills..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResumes.map((resume) => (
                <ResumeCard
                  key={resume.id}
                  resume={resume}
                  score={scores.find(s => s.resumeId === resume.id && s.jobId === selectedJob?.id)}
                  onClick={() => setSelectedResume(resume)}
                  isSelected={selectedResume?.id === resume.id}
                />
              ))}
            </div>

            {filteredResumes.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No resumes found</p>
                <button
                  onClick={() => setShowResumeImporter(true)}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                >
                  Import Your First Resume
                </button>
              </div>
            )}
          </div>
        )}

        {/* Rankings View */}
        {currentView === 'rankings' && (
          <div className="space-y-6">
            {/* Job Selection */}
            {!selectedJob ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Select a Job Description</h2>
                <p className="text-gray-500 mb-6">Choose a job to rank candidates against</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
                  {jobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      isSelected={false}
                      onSelect={setSelectedJob}
                      isCompact
                    />
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* Selected Job Header */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setSelectedJob(null)}
                        className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                      >
                        <ChevronRight className="w-5 h-5 rotate-180" />
                      </button>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{selectedJob.title}</h2>
                        <p className="text-sm text-gray-500">{selectedJob.company} • {selectedJob.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedJob(null)}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium"
                      >
                        Change Job
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={handleScoreResumes}
                    disabled={isScoring}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 transition-all"
                  >
                    {isScoring ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
                    {isScoring ? 'Ranking...' : 'AI Rank Candidates'}
                  </button>

                  <button
                    onClick={handleReRank}
                    disabled={isScoring || scores.length === 0}
                    className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 disabled:opacity-50 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Re-rank
                  </button>

                  <button
                    onClick={() => setFilterOpen(true)}
                    className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors lg:hidden"
                  >
                    <FilterIcon className="w-4 h-4" />
                    Filter
                  </button>

                  <button
                    onClick={() => setShowResumeImporter(true)}
                    className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors ml-auto"
                  >
                    <Plus className="w-4 h-4" />
                    Add Resume
                  </button>
                </div>

                {/* Stats Row */}
                {scores.length > 0 && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <div className="text-sm text-gray-500">Candidates Ranked</div>
                      <div className="text-2xl font-bold text-gray-900">{scores.length}</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <div className="text-sm text-gray-500">Average Score</div>
                      <div className="text-2xl font-bold text-gray-900">{Math.round(scores.reduce((sum, s) => sum + s.relevanceScore, 0) / scores.length)}%</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <div className="text-sm text-gray-500">Top Score</div>
                      <div className="text-2xl font-bold text-green-600">{Math.max(...scores.map(s => s.relevanceScore))}%</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                      <div className="text-sm text-gray-500">Filtered</div>
                      <div className="text-2xl font-bold text-blue-600">{rankedResumes.length}</div>
                    </div>
                  </div>
                )}

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left: Ranking Table */}
                  <div className="lg:col-span-2">
                    <RankingTable
                      resumes={rankedResumes}
                      scores={scores.filter(s => s.jobId === selectedJob.id)}
                      onReorder={handleReorder}
                    />
                  </div>

                  {/* Right: Selected Candidate Details */}
                  <div className="lg:col-span-1">
                    {selectedResume && scores.find(s => s.resumeId === selectedResume.id && s.jobId === selectedJob.id) ? (
                      <ScorePanel
                        score={scores.find(s => s.resumeId === selectedResume.id && s.jobId === selectedJob.id)!}
                        resumeName={selectedResume.name}
                      />
                    ) : (
                      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                        <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Select a candidate to view detailed analysis</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mobile Filter Panel */}
                <FilterPanel
                  filter={filter}
                  onFilterChange={setFilter}
                  availableSkills={availableSkills}
                  availableLocations={availableLocations}
                  isOpen={filterOpen}
                  onClose={() => setFilterOpen(false)}
                />
              </>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {showJobInput && (
        <JobInput
          onJobSelect={handleJobCreate}
          onClose={() => setShowJobInput(false)}
        />
      )}

      {showResumeImporter && (
        <ResumeImporter
          onImport={handleResumeImport}
          onClose={() => setShowResumeImporter(false)}
        />
      )}

      {/* Resume Detail Modal */}
      {selectedResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">{selectedResume.name}</h2>
                  <p className="text-blue-100 text-sm">{selectedResume.email}</p>
                </div>
                <button
                  onClick={() => setSelectedResume(null)}
                  className="p-2 hover:bg-white/20 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Summary</h4>
                  <p className="text-gray-600">{selectedResume.summary}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedResume.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Experience</h4>
                  <p className="text-gray-600">{selectedResume.yearsOfExperience} years</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Education</h4>
                  <p className="text-gray-600">{selectedResume.education}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Previous Roles</h4>
                  <ul className="space-y-1">
                    {selectedResume.previousRoles.map((role, idx) => (
                      <li key={idx} className="text-gray-600 text-sm">• {role}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
