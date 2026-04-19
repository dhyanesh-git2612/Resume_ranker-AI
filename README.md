# ResumeRanker AI - Intelligent Candidate Ranking System

A GenAI-driven web application that ranks candidate résumés by relevance to a given job description. Built with React, TypeScript, Vite, and Tailwind CSS.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Data Structures](#data-structures)
- [API Surface](#api-surface)
- [Component Architecture](#component-architecture)
- [2-Hour Build Plan](#2-hour-build-plan)
- [Extension Plan](#extension-plan)
- [Deployment](#deployment)

## 🎯 Overview

### Purpose
ResumeRanker AI helps hiring managers and recruiters efficiently evaluate and rank candidate resumes against job descriptions using AI-powered relevance scoring.

### User Roles
1. **Hiring Manager** - Create job descriptions, view ranked candidates, make hiring decisions
2. **Recruiter** - Import resumes, manage candidate pool, filter and search candidates
3. **Guest/Demo** - Explore functionality with pre-loaded sample data

## ✨ Features

### MVP Features (60-90 minutes build)
- ✅ Job description input and storage
- ✅ Resume import (text or PDF-to-text)
- ✅ AI-powered relevance scoring and ranking
- ✅ Interactive ranking view with drag-and-drop
- ✅ Filtering by skills, experience, location
- ✅ Simple demo mode (pre-loaded data)
- ✅ Responsive UI (desktop and mobile)

### Additional Features
- Real-time search across candidates
- Detailed candidate analysis panels
- Export ranking results
- Multi-job comparison
- Skill gap analysis

## 🛠️ Tech Stack

### Frontend
- **React 19.2.3** - UI framework
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool
- **Tailwind CSS 4.1.17** - Styling
- **Lucide React** - Icons
- **React Hot Toast** - Notifications
- **@dnd-kit** - Drag and drop

### Backend (Mock for MVP)
- **In-memory data store** - For MVP/demo
- **Simulated AI scoring** - Rule-based relevance algorithm

### AI/NLP Services
- **Mock AI Service** - Simulates AI scoring (replaceable with OpenAI API)
- **Future Integration**: OpenAI GPT-4 for semantic similarity scoring

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd resume-ranker-ai

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables
No environment variables required for MVP. For production with real AI API:

```env
# .env
VITE_OPENAI_API_KEY=your_api_key_here
VITE_API_URL=https://api.yourapp.com
```

## 📁 Project Structure

```
resume-ranker-ai/
├── src/
│   ├── components/
│   │   ├── JobCard.tsx          # Job description card component
│   │   ├── ResumeCard.tsx       # Resume preview card
│   │   ├── ScorePanel.tsx       # Detailed scoring analysis
│   │   ├── RankingTable.tsx     # Interactive ranking table
│   │   ├── FilterPanel.tsx      # Filter controls
│   │   ├── ResumeImporter.tsx   # Resume upload/import
│   │   ├── JobInput.tsx         # Job creation form
│   │   └── StatsCard.tsx        # Statistics display
│   ├── data/
│   │   └── seedData.ts          # Sample jobs and resumes
│   ├── services/
│   │   ├── scoringService.ts    # AI scoring logic
│   │   └── dataService.ts       # Data management
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Main application
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 📊 Data Structures

### Job Interface
```typescript
interface Job {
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
```

### Resume Interface
```typescript
interface Resume {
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
```

### Score Interface
```typescript
interface ResumeScore {
  id: string;
  resumeId: string;
  jobId: string;
  relevanceScore: number;      // 0-100
  matchingSkills: string[];
  missingSkills: string[];
  experienceMatch: number;     // Percentage
  locationMatch: boolean;
  summary: string;
  rank: number;
}
```

### Seed Data
The application comes with 3 sample jobs and 6 sample resumes for immediate testing.

## 🔌 API Surface

### Current (Mock) API

```typescript
// Scoring Service
const mockScoreResumesAPI = async (
  job: Job, 
  resumes: Resume[]
): Promise<ScoringResult>

// Data Services
const jobService = {
  getAll: () => Job[],
  getById: (id: string) => Job | undefined,
  create: (job: Omit<Job, 'id' | 'createdAt'>) => Job,
  update: (id: string, updates: Partial<Job>) => Job | undefined,
  delete: (id: string) => boolean,
}

const resumeService = {
  getAll: () => Resume[],
  getById: (id: string) => Resume | undefined,
  create: (resume: Omit<Resume, 'id' | 'createdAt'>) => Resume,
  parseFromText: (text: string) => Omit<Resume, 'id' | 'createdAt'>,
}
```

### Future Real API Endpoints

```typescript
// POST /api/jobs - Create job
// GET /api/jobs - List jobs
// GET /api/jobs/:id - Get job details

// POST /api/resumes - Import resume
// GET /api/resumes - List resumes
// POST /api/resumes/parse - Parse text to resume

// POST /api/score/rank - Rank resumes for job
// GET /api/score/:jobId - Get scores for job
```

## 🏗️ Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        App.tsx                               │
│  (State Management, Navigation, Global Events)               │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
┌───────▼────────┐   ┌────────▼────────┐   ┌───────▼────────┐
│  JobCard       │   │  ResumeCard     │   │  RankingTable  │
│  (Display)     │   │  (Display)      │   │  (Drag-drop)   │
└────────────────┘   └─────────────────┘   └────────────────┘
        │                     │                     │
┌───────▼────────┐   ┌────────▼────────┐   ┌───────▼────────┐
│  ScorePanel    │   │  StatsCard      │   │  FilterPanel   │
│  (Analysis)    │   │  (Summary)      │   │  (Controls)    │
└────────────────┘   └─────────────────┘   └────────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Services Layer   │
                    │  - scoringService  │
                    │  - dataService     │
                    └───────────────────┘
```

### Data Flow
```
User Action → Component State → Service Call → Data Update → Re-render
     ↓              ↓                  ↓              ↓           ↓
  Click        setSelectedJob    jobService.get   setState   UI Updates
```

## ⏱️ 2-Hour Build Plan

### Sprint 1: Setup & Core (0-20 min)
- [x] Initialize React + Vite + TypeScript project
- [x] Install dependencies (Tailwind, Lucide, etc.)
- [x] Set up project structure and folders

### Sprint 2: Data Layer (20-40 min)
- [x] Create TypeScript interfaces
- [x] Build seed data (3 jobs, 6 resumes)
- [x] Implement data service with CRUD operations

### Sprint 3: Scoring Engine (40-60 min)
- [x] Implement relevance scoring algorithm
- [x] Skill matching logic
- [x] Experience and location matching
- [x] Score summary generation

### Sprint 4: Core Components (60-90 min)
- [x] JobCard component
- [x] ResumeCard component
- [x] ScorePanel component
- [x] RankingTable component

### Sprint 5: Input/Export (90-110 min)
- [x] JobInput form
- [x] ResumeImporter with text parsing
- [x] FilterPanel with all filters
- [x] StatsCard for dashboard

### Sprint 6: Integration & Polish (110-120 min)
- [x] Main App component with routing
- [x] Mobile responsive design
- [x] Toast notifications
- [x] Build and test

## 🔄 Extension Plan

### Phase 1: Real Data & Auth (Week 1)
- [ ] Replace in-memory store with PostgreSQL/MongoDB
- [ ] Implement user authentication (Auth0/Firebase)
- [ ] Add role-based access control
- [ ] Create API endpoints with Express/FastAPI

### Phase 2: Real AI Integration (Week 2)
- [ ] Integrate OpenAI API for semantic scoring
- [ ] Add embedding-based similarity matching
- [ ] Implement LLM-powered summary generation
- [ ] Add explainable AI features

### Phase 3: Advanced Features (Week 3)
- [ ] PDF parsing with OCR
- [ ] Bulk resume import
- [ ] Export to CSV/Excel
- [ ] Email notifications
- [ ] Candidate communication tracking

### Phase 4: Analytics & Reporting (Week 4)
- [ ] Hiring funnel analytics
- [ ] Time-to-hire metrics
- [ ] Diversity tracking
- [ ] Custom report generation

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Netlify
```bash
# Build first
npm run build

# Deploy
netlify deploy --prod
```

### Docker
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
```

## 📝 License

MIT License - Feel free to use this project for learning and commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For issues and questions, please open a GitHub issue.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
