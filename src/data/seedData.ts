import { Job, Resume } from '../types';

export const seedJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    description: `We are seeking a Senior Frontend Developer to join our growing team. 
The ideal candidate will have extensive experience with React, TypeScript, and modern CSS frameworks.
You will be responsible for building scalable web applications and mentoring junior developers.
Key responsibilities include code review, architecture decisions, and collaborating with UX/UI teams.`,
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    preferredSkills: ['Next.js', 'GraphQL', 'Jest', 'CI/CD', 'Git'],
    location: 'San Francisco, CA',
    experienceLevel: 'Senior',
    minYears: 5,
    maxYears: 10,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'job-2',
    title: 'Machine Learning Engineer',
    company: 'AI Solutions Ltd.',
    description: `Join our AI team to build cutting-edge machine learning models and applications.
We need someone passionate about NLP, computer vision, and deep learning frameworks.
You will work on real-world problems and deploy models at scale.`,
    requiredSkills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning'],
    preferredSkills: ['NLP', 'Computer Vision', 'AWS', 'Docker', 'Kubernetes'],
    location: 'Remote',
    experienceLevel: 'Mid',
    minYears: 3,
    maxYears: 7,
    createdAt: new Date('2024-01-20'),
  },
  {
    id: 'job-3',
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    description: `We're looking for a versatile Full Stack Developer who can work across the entire stack.
You'll be building features from scratch and have ownership of your work.
Experience with both frontend and backend technologies is essential.`,
    requiredSkills: ['JavaScript', 'Node.js', 'React', 'PostgreSQL', 'REST API'],
    preferredSkills: ['MongoDB', 'Express', 'AWS Lambda', 'Docker', 'Redis'],
    location: 'New York, NY',
    experienceLevel: 'Mid',
    minYears: 2,
    maxYears: 5,
    createdAt: new Date('2024-02-01'),
  },
];

export const seedResumes: Resume[] = [
  {
    id: 'resume-1',
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
    summary: 'Senior Frontend Developer with 7 years of experience building scalable web applications. Expert in React, TypeScript, and modern CSS frameworks. Led teams of 5+ developers and architected multiple production systems.',
    skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Next.js', 'GraphQL', 'Jest', 'HTML', 'CSS', 'Git'],
    yearsOfExperience: 7,
    education: 'BS Computer Science, Stanford University',
    previousRoles: ['Senior Frontend Developer at Google', 'Frontend Developer at Airbnb'],
    rawText: `SARAH CHEN
Senior Frontend Developer
San Francisco, CA | sarah.chen@email.com | (555) 123-4567

SUMMARY
Senior Frontend Developer with 7 years of experience building scalable web applications. Expert in React, TypeScript, and modern CSS frameworks. Led teams of 5+ developers and architected multiple production systems.

SKILLS
React, TypeScript, JavaScript, Tailwind CSS, Next.js, GraphQL, Jest, HTML, CSS, Git

EXPERIENCE
Senior Frontend Developer | Google | 2021-Present
- Led development of new React-based dashboard serving 1M+ users
- Implemented TypeScript migration reducing bugs by 40%
- Mentored 5 junior developers

Frontend Developer | Airbnb | 2018-2021
- Built responsive UI components used across multiple products
- Improved page load time by 35% through optimization

EDUCATION
BS Computer Science, Stanford University, 2017`,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 'resume-2',
    name: 'Michael Rodriguez',
    email: 'm.rodriguez@email.com',
    phone: '(555) 234-5678',
    location: 'Austin, TX',
    summary: 'Full Stack Developer with 4 years of experience. Strong background in JavaScript, Node.js, and React. Passionate about clean code and user experience.',
    skills: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'PostgreSQL', 'MongoDB', 'Express', 'HTML', 'CSS', 'AWS'],
    yearsOfExperience: 4,
    education: 'BS Software Engineering, University of Texas',
    previousRoles: ['Full Stack Developer at TechStart', 'Junior Developer at WebAgency'],
    rawText: `MICHAEL RODRIGUEZ
Full Stack Developer
Austin, TX | m.rodriguez@email.com | (555) 234-5678

SUMMARY
Full Stack Developer with 4 years of experience. Strong background in JavaScript, Node.js, and React. Passionate about clean code and user experience.

SKILLS
JavaScript, TypeScript, Node.js, React, PostgreSQL, MongoDB, Express, HTML, CSS, AWS

EXPERIENCE
Full Stack Developer | TechStart | 2022-Present
- Developed and maintained multiple client projects
- Implemented RESTful APIs serving 100K+ requests daily

Junior Developer | WebAgency | 2020-2022
- Built responsive websites for various clients
- Collaborated with design team on UI/UX improvements

EDUCATION
BS Software Engineering, University of Texas, 2020`,
    createdAt: new Date('2024-01-12'),
  },
  {
    id: 'resume-3',
    name: 'Emily Watson',
    email: 'emily.watson@email.com',
    phone: '(555) 345-6789',
    location: 'San Francisco, CA',
    summary: 'Frontend Developer with 3 years of experience specializing in React and modern web technologies. Quick learner with strong problem-solving skills.',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Sass', 'Webpack', 'Git', 'Figma'],
    yearsOfExperience: 3,
    education: 'BA Design, UC Berkeley',
    previousRoles: ['Frontend Developer at DesignCo', 'Intern at CreativeStudio'],
    rawText: `EMILY WATSON
Frontend Developer
San Francisco, CA | emily.watson@email.com | (555) 345-6789

SUMMARY
Frontend Developer with 3 years of experience specializing in React and modern web technologies. Quick learner with strong problem-solving skills.

SKILLS
React, JavaScript, HTML, CSS, Sass, Webpack, Git, Figma

EXPERIENCE
Frontend Developer | DesignCo | 2022-Present
- Created responsive web applications for clients
- Collaborated with designers to implement pixel-perfect UIs

Intern | CreativeStudio | 2021
- Assisted in building landing pages and marketing sites

EDUCATION
BA Design, UC Berkeley, 2021`,
    createdAt: new Date('2024-01-14'),
  },
  {
    id: 'resume-4',
    name: 'David Kim',
    email: 'david.kim@email.com',
    phone: '(555) 456-7890',
    location: 'Seattle, WA',
    summary: 'Senior Software Engineer with 9 years of experience. Expert in full-stack development with focus on scalable architecture and performance optimization.',
    skills: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes', 'GraphQL', 'Tailwind CSS'],
    yearsOfExperience: 9,
    education: 'MS Computer Science, University of Washington',
    previousRoles: ['Senior Engineer at Amazon', 'Software Engineer at Microsoft'],
    rawText: `DAVID KIM
Senior Software Engineer
Seattle, WA | david.kim@email.com | (555) 456-7890

SUMMARY
Senior Software Engineer with 9 years of experience. Expert in full-stack development with focus on scalable architecture and performance optimization.

SKILLS
TypeScript, JavaScript, React, Node.js, Python, PostgreSQL, AWS, Docker, Kubernetes, GraphQL, Tailwind CSS

EXPERIENCE
Senior Engineer | Amazon | 2020-Present
- Architected microservices handling millions of requests
- Led team of 8 engineers

Software Engineer | Microsoft | 2016-2020
- Developed cloud-based solutions for enterprise clients
- Improved system reliability to 99.99% uptime

EDUCATION
MS Computer Science, University of Washington, 2016`,
    createdAt: new Date('2024-01-08'),
  },
  {
    id: 'resume-5',
    name: 'Jessica Park',
    email: 'jessica.park@email.com',
    phone: '(555) 567-8901',
    location: 'Los Angeles, CA',
    summary: 'Junior Frontend Developer with 1.5 years of experience. Eager to learn and contribute to exciting projects. Strong foundation in web fundamentals.',
    skills: ['JavaScript', 'HTML', 'CSS', 'React', 'Bootstrap', 'Git'],
    yearsOfExperience: 1.5,
    education: 'BS Computer Science, UCLA',
    previousRoles: ['Junior Developer at LocalAgency'],
    rawText: `JESSICA PARK
Junior Frontend Developer
Los Angeles, CA | jessica.park@email.com | (555) 567-8901

SUMMARY
Junior Frontend Developer with 1.5 years of experience. Eager to learn and contribute to exciting projects. Strong foundation in web fundamentals.

SKILLS
JavaScript, HTML, CSS, React, Bootstrap, Git

EXPERIENCE
Junior Developer | LocalAgency | 2023-Present
- Built responsive websites for small business clients
- Learned modern development practices

EDUCATION
BS Computer Science, UCLA, 2023`,
    createdAt: new Date('2024-01-16'),
  },
  {
    id: 'resume-6',
    name: 'Alex Thompson',
    email: 'alex.thompson@email.com',
    phone: '(555) 678-9012',
    location: 'San Francisco, CA',
    summary: 'Full Stack Developer with 6 years of experience. Specialized in React, TypeScript, and cloud technologies. Proven track record of delivering high-quality software.',
    skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'PostgreSQL', 'GraphQL', 'AWS', 'Docker', 'Tailwind CSS', 'Jest'],
    yearsOfExperience: 6,
    education: 'BS Computer Engineering, UC San Diego',
    previousRoles: ['Full Stack Developer at CloudTech', 'Software Developer at DataCorp'],
    rawText: `ALEX THOMPSON
Full Stack Developer
San Francisco, CA | alex.thompson@email.com | (555) 678-9012

SUMMARY
Full Stack Developer with 6 years of experience. Specialized in React, TypeScript, and cloud technologies. Proven track record of delivering high-quality software.

SKILLS
React, TypeScript, JavaScript, Node.js, PostgreSQL, GraphQL, AWS, Docker, Tailwind CSS, Jest

EXPERIENCE
Full Stack Developer | CloudTech | 2021-Present
- Built SaaS platform serving 50K+ users
- Implemented CI/CD pipelines reducing deployment time by 60%

Software Developer | DataCorp | 2019-2021
- Developed internal tools and dashboards
- Optimized database queries improving performance

EDUCATION
BS Computer Engineering, UC San Diego, 2018`,
    createdAt: new Date('2024-01-11'),
  },
];
