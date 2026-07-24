export interface SkillCategory {
  category: string;
  skills: { name: string; level?: number; iconName?: string; highlight?: boolean }[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  techStack: string[];
  description: string;
  keyAchivements: string[];
  metrics?: string;
  githubUrl?: string;
  category: 'Full-Stack' | 'AI / ML' | 'Mobile Dev';
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  techUsed: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  location: string;
  grade: string;
}

export interface Certification {
  title: string;
  issuer: string;
  type?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface JobFitResult {
  matchPercentage: number;
  overallAssessment: string;
  matchingSkills: string[];
  missingOrBonusSkills: string[];
  strengthsAlignment: string[];
  interviewQuestionsToAsk: string[];
}
