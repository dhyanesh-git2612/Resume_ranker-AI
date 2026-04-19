import { Job, Resume, FilterState } from '../types';
import { seedJobs, seedResumes } from '../data/seedData';

// In-memory data store (in production, this would be a database)
let jobs: Job[] = [...seedJobs];
let resumes: Resume[] = [...seedResumes];

// Service functions for jobs
export const jobService = {
  getAll: (): Job[] => jobs,
  
  getById: (id: string): Job | undefined => jobs.find(j => j.id === id),
  
  create: (job: Omit<Job, 'id' | 'createdAt'>): Job => {
    const newJob: Job = {
      ...job,
      id: `job-${Date.now()}`,
      createdAt: new Date(),
    };
    jobs.push(newJob);
    return newJob;
  },
  
  update: (id: string, updates: Partial<Job>): Job | undefined => {
    const index = jobs.findIndex(j => j.id === id);
    if (index === -1) return undefined;
    jobs[index] = { ...jobs[index], ...updates };
    return jobs[index];
  },
  
  delete: (id: string): boolean => {
    const index = jobs.findIndex(j => j.id === id);
    if (index === -1) return false;
    jobs.splice(index, 1);
    return true;
  },
};

// Service functions for resumes
export const resumeService = {
  getAll: (): Resume[] => resumes,
  
  getById: (id: string): Resume | undefined => resumes.find(r => r.id === id),
  
  create: (resume: Omit<Resume, 'id' | 'createdAt'>): Resume => {
    const newResume: Resume = {
      ...resume,
      id: `resume-${Date.now()}`,
      createdAt: new Date(),
    };
    resumes.push(newResume);
    return newResume;
  },
  
  update: (id: string, updates: Partial<Resume>): Resume | undefined => {
    const index = resumes.findIndex(r => r.id === id);
    if (index === -1) return undefined;
    resumes[index] = { ...resumes[index], ...updates };
    return resumes[index];
  },
  
  delete: (id: string): boolean => {
    const index = resumes.findIndex(r => r.id === id);
    if (index === -1) return false;
    resumes.splice(index, 1);
    return true;
  },
  
  // Parse text content and extract basic information
  parseFromText: (text: string): Omit<Resume, 'id' | 'createdAt'> => {
    const lines = text.split('\n').filter(line => line.trim());
    
    // Try to extract name (first line, typically uppercase)
    const name = lines[0]?.trim() || 'Unknown Candidate';
    
    // Try to find email
    const emailLine = lines.find(line => line.includes('@'));
    const email = emailLine?.match(/[\w.+-]+@[\w-]+\.[\w.-]+/)?.[0] || 'N/A';
    
    // Try to find phone
    const phone = emailLine?.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)?.[0] || 'N/A';
    
    // Try to find location
    const locationLine = lines.find(line => 
      line.match(/([A-Z][a-z]+,\s*[A-Z]{2})|([A-Z][a-z]+\s+[A-Z][a-z]+)/)
    );
    const location = locationLine?.match(/[A-Z][a-z]+,\s*[A-Z]{2}/)?.[0] || 'Unknown';
    
    // Extract skills (common tech keywords)
    const skillKeywords = [
      'React', 'TypeScript', 'JavaScript', 'Python', 'Java', 'Node.js', 
      'CSS', 'HTML', 'SQL', 'AWS', 'Docker', 'Git', 'GraphQL', 'MongoDB',
      'PostgreSQL', 'Express', 'Angular', 'Vue', 'Tailwind', 'Next.js',
      'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch'
    ];
    const textContent = text.toLowerCase();
    const skills = skillKeywords.filter(skill => 
      textContent.includes(skill.toLowerCase())
    );
    
    // Extract years of experience
    const expMatch = text.match(/(\d+(\.\d+)?)\s*years?\s*(of\s*)?experience/i);
    const yearsOfExperience = expMatch ? parseFloat(expMatch[1]) : 0;
    
    // Extract summary (look for SUMMARY section or first paragraph)
    const summaryIndex = lines.findIndex(l => l.toLowerCase().includes('summary'));
    const summaryStart = summaryIndex >= 0 ? summaryIndex + 1 : 1;
    const summaryEnd = lines.findIndex((l, i) => i > summaryStart && l.match(/^[A-Z\s]+$/));
    const summary = lines
      .slice(summaryStart, summaryEnd > 0 ? summaryStart + summaryEnd : summaryStart + 3)
      .join(' ')
      .trim() || 'No summary provided';
    
    // Extract education
    const eduIndex = lines.findIndex(l => l.toLowerCase().includes('education') || l.toLowerCase().includes('university'));
    const education = eduIndex >= 0 ? lines.slice(eduIndex, eduIndex + 2).join(' ').trim() : 'Not specified';
    
    // Extract previous roles
    const roles: string[] = [];
    lines.forEach(line => {
      if (line.match(/\d{4}/) && !line.toLowerCase().includes('education')) {
        roles.push(line.trim());
      }
    });
    
    return {
      name,
      email,
      phone,
      location,
      summary,
      skills,
      yearsOfExperience,
      education,
      previousRoles: roles.slice(0, 5),
      rawText: text,
    };
  },
};

// Filter resumes based on criteria
export const filterResumes = (
  resumeList: Resume[],
  filter: FilterState,
  scores?: { resumeId: string; relevanceScore: number }[]
): Resume[] => {
  return resumeList.filter(resume => {
    // Filter by minimum score if scores provided
    if (scores) {
      const scoreEntry = scores.find(s => s.resumeId === resume.id);
      if (scoreEntry && scoreEntry.relevanceScore < filter.minScore) {
        return false;
      }
    }
    
    // Filter by skills (resume must have at least one of the selected skills)
    if (filter.skills.length > 0) {
      const hasSkill = resume.skills.some(skill =>
        filter.skills.some(f => skill.toLowerCase().includes(f.toLowerCase()))
      );
      if (!hasSkill) return false;
    }
    
    // Filter by experience range
    if (resume.yearsOfExperience < filter.experienceRange[0] || 
        resume.yearsOfExperience > filter.experienceRange[1]) {
      return false;
    }
    
    // Filter by location
    if (filter.locations.length > 0) {
      const hasLocation = filter.locations.some(loc =>
        resume.location.toLowerCase().includes(loc.toLowerCase())
      );
      if (!hasLocation) return false;
    }
    
    return true;
  });
};

// Get all unique skills from resumes
export const getAllSkills = (): string[] => {
  const allSkills = new Set<string>();
  resumes.forEach(resume => {
    resume.skills.forEach(skill => allSkills.add(skill));
  });
  return Array.from(allSkills).sort();
};

// Get all unique locations
export const getAllLocations = (): string[] => {
  const locations = new Set<string>();
  resumes.forEach(resume => {
    const loc = resume.location.split(',')[1]?.trim() || 'Unknown';
    locations.add(loc);
  });
  return Array.from(locations).sort();
};
