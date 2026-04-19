export interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  location: string;
  experienceLevel: 'Entry' | 'Mid' | 'Senior' | 'Executive';
  minYears: number;
  maxYears: number;
  createdAt: Date;
}

export interface Resume {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  yearsOfExperience: number;
  education: string;
  previousRoles: string[];
  rawText: string;
  createdAt: Date;
}

export interface ResumeScore {
  id: string;
  resumeId: string;
  jobId: string;
  relevanceScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  experienceMatch: number;
  locationMatch: boolean;
  summary: string;
  rank: number;
}

export interface ScoringResult {
  scores: ResumeScore[];
  averageScore: number;
  topSkills: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'hiring_manager' | 'recruiter' | 'guest';
}

export interface FilterState {
  minScore: number;
  skills: string[];
  experienceRange: [number, number];
  locations: string[];
}
