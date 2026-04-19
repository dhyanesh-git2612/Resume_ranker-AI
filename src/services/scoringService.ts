import { Job, Resume, ResumeScore, ScoringResult } from '../types';
import { v4 as uuidv4 } from 'uuid';

// Simulates AI-powered relevance scoring
// In production, this would call an actual AI/NLP API like OpenAI
export const calculateRelevanceScore = (job: Job, resume: Resume): ResumeScore => {
  // Skill matching score (40% weight)
  const requiredSkillMatches = job.requiredSkills.filter(skill =>
    resume.skills.some(resumeSkill => 
      resumeSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(resumeSkill.toLowerCase())
    )
  );
  
  const preferredSkillMatches = job.preferredSkills.filter(skill =>
    resume.skills.some(resumeSkill =>
      resumeSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(resumeSkill.toLowerCase())
    )
  );

  const requiredSkillScore = (requiredSkillMatches.length / job.requiredSkills.length) * 40;
  const preferredSkillScore = (preferredSkillMatches.length / job.preferredSkills.length) * 15;

  // Experience match score (25% weight)
  const experienceDiff = Math.abs(resume.yearsOfExperience - ((job.minYears + job.maxYears) / 2));
  const maxExperienceDiff = Math.max(job.maxYears - job.minYears, 5);
  const experienceScore = Math.max(0, (1 - experienceDiff / maxExperienceDiff)) * 25;

  // Location match score (10% weight)
  const locationMatch = job.location === 'Remote' || 
    resume.location.toLowerCase().includes(job.location.toLowerCase().split(',')[0].toLowerCase());
  const locationScore = locationMatch ? 10 : 0;

  // Summary/Description semantic similarity simulation (10% weight)
  // In production, this would use embeddings from an AI model
  const summaryKeywords = job.description.toLowerCase().split(' ');
  const resumeKeywords = resume.summary.toLowerCase().split(' ');
  const keywordMatches = summaryKeywords.filter(keyword =>
    keyword.length > 4 && resumeKeywords.some(rk => rk.includes(keyword))
  );
  const semanticScore = Math.min(10, (keywordMatches.length / 5) * 10);

  // Calculate total score
  const relevanceScore = Math.round(
    requiredSkillScore + 
    preferredSkillScore + 
    experienceScore + 
    locationScore + 
    semanticScore
  );

  // Generate summary
  const missingSkills = job.requiredSkills.filter(skill =>
    !requiredSkillMatches.includes(skill)
  );

  const summary = generateScoreSummary(relevanceScore, requiredSkillMatches, missingSkills, resume.yearsOfExperience, job);

  return {
    id: uuidv4(),
    resumeId: resume.id,
    jobId: job.id,
    relevanceScore,
    matchingSkills: [...requiredSkillMatches, ...preferredSkillMatches],
    missingSkills,
    experienceMatch: Math.round(experienceScore / 25 * 100),
    locationMatch,
    summary,
    rank: 0, // Will be set after sorting
  };
};

const generateScoreSummary = (
  score: number,
  matchingSkills: string[],
  missingSkills: string[],
  yearsExp: number,
  job: Job
): string => {
  if (score >= 80) {
    return `Excellent match! Strong alignment with ${matchingSkills.length} key skills. ${yearsExp} years experience well-suited for ${job.title} role.`;
  } else if (score >= 60) {
    return `Good match with ${matchingSkills.length} matching skills. Consider ${missingSkills.length > 0 ? missingSkills.slice(0, 2).join(', ') + ' experience' : 'additional training'}.`;
  } else if (score >= 40) {
    return `Moderate match. Candidate has ${matchingSkills.length} relevant skills but may need development in ${missingSkills.slice(0, 2).join(', ')}.`;
  } else {
    return `Limited match. Significant skill gaps exist. Consider for junior positions or additional training.`;
  }
};

export const scoreAllResumes = (job: Job, resumes: Resume[]): ScoringResult => {
  const scores = resumes.map(resume => calculateRelevanceScore(job, resume));
  
  // Sort by relevance score and assign ranks
  scores.sort((a, b) => b.relevanceScore - a.relevanceScore);
  scores.forEach((score, index) => {
    score.rank = index + 1;
  });

  const averageScore = Math.round(scores.reduce((sum, s) => sum + s.relevanceScore, 0) / scores.length);
  
  // Find top skills across all resumes
  const allSkills = resumes.flatMap(r => r.skills);
  const skillCounts: Record<string, number> = {};
  allSkills.forEach(skill => {
    skillCounts[skill] = (skillCounts[skill] || 0) + 1;
  });
  const topSkills = Object.entries(skillCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([skill]) => skill);

  return {
    scores,
    averageScore,
    topSkills,
  };
};

// Mock API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockScoreResumesAPI = async (job: Job, resumes: Resume[]): Promise<ScoringResult> => {
  await delay(800); // Simulate API latency
  return scoreAllResumes(job, resumes);
};
