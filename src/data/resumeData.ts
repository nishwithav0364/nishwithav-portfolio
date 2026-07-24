import { Project, Experience, Education, Certification, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: "NISHWITHA V",
  title: "Software Engineer | Full Stack Developer | AI & Data Engineering",
  location: "Mysore, Karnataka, India",
  phone: "+91 6366154117",
  email: "nishwitha3@gmail.com",
  github: "https://github.com/nishwithav0364",
  githubUsername: "nishwithav0364",
  linkedin: "https://www.linkedin.com/in/nishwitha-v",
  linkedinHandle: "nishwitha-v",
  relocationStatus: "Open to relocation and remote opportunities",
  summary: `Enthusiastic Software Engineer with a strong foundation in software development, object-oriented programming, data structures, and full-stack application development. Skilled in Python, JavaScript, React, Node.js, SQL, and REST APIs with hands-on experience building scalable applications. Passionate about solving software engineering problems through clean, maintainable code while collaborating effectively in Agile teams. A quick learner who adapts to new technologies and is eager to contribute to software development, maintenance, and continuous improvement.`
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 90, highlight: true },
      { name: "JavaScript", level: 88, highlight: true },
      { name: "Kotlin", level: 82, highlight: true },
      { name: "SQL", level: 85, highlight: true },
      { name: "HTML & CSS", level: 92, highlight: false }
    ]
  },
  {
    category: "Frontend & Mobile",
    skills: [
      { name: "React.js", level: 88, highlight: true },
      { name: "React Native", level: 84, highlight: true },
      { name: "Jetpack Compose (Android)", level: 82, highlight: true },
      { name: "Tailwind CSS", level: 90, highlight: false }
    ]
  },
  {
    category: "Backend & Database",
    skills: [
      { name: "Node.js", level: 85, highlight: true },
      { name: "Express.js", level: 85, highlight: true },
      { name: "REST APIs", level: 90, highlight: true },
      { name: "Firestore & Firebase Auth", level: 86, highlight: true },
      { name: "MySQL", level: 82, highlight: false }
    ]
  },
  {
    category: "AI / ML & Data",
    skills: [
      { name: "Google AI Studio & Gemini API", level: 92, highlight: true },
      { name: "TensorFlow", level: 80, highlight: true },
      { name: "Pandas", level: 85, highlight: false },
      { name: "Matplotlib", level: 82, highlight: false }
    ]
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: 90, highlight: true },
      { name: "VS Code", level: 92, highlight: false },
      { name: "Android Studio", level: 85, highlight: false },
      { name: "Google Cloud Labs", level: 82, highlight: false }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Android App Development Intern – Generative AI",
    company: "MindMatrix.io",
    period: "Feb 2026 – May 2026",
    location: "Remote / Hybrid",
    type: "Internship",
    highlights: [
      "Built native Android applications using Kotlin and Jetpack Compose, integrating live generative AI features via Google AI Studio and the Gemini API.",
      "Implemented Firebase Authentication, Firestore, and Storage, and deployed cloud-connected features using Google Cloud Labs.",
      "Collaborated with a development team in Android Studio, using Git for version control across the project lifecycle."
    ],
    techUsed: ["Kotlin", "Jetpack Compose", "Gemini API", "Google AI Studio", "Firebase Auth", "Firestore", "Google Cloud Labs", "Git"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "ecommerce-analytics",
    title: "E-Commerce Analytics Module",
    subtitle: "MERN Stack + Python Analytics",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB / MySQL", "Python", "Pandas", "Matplotlib", "REST APIs"],
    description: "Full-stack MERN web application with REST APIs and reusable React components to analyze user behavior, conversion funnels, and sales trends.",
    keyAchivements: [
      "Developed custom REST APIs and reusable React analytics widgets for real-time customer behavior tracking.",
      "Automated data processing and visualization pipeline using Python, Pandas, and Matplotlib.",
      "Reduced manual reporting effort by approximately 40% while using Git for structured team collaboration."
    ],
    metrics: "40% reduction in reporting time",
    githubUrl: "https://github.com/nishwithav0364",
    category: "Full-Stack",
    featured: true
  },
  {
    id: "financial-management",
    title: "Financial Management & Spending Predictor App",
    subtitle: "React Native + TensorFlow",
    techStack: ["React Native", "TensorFlow", "Android", "JavaScript / Python", "Real-time Alerts"],
    description: "Cross-platform mobile application utilizing a trained TensorFlow model to predict monthly spending patterns from historical transaction data and deliver personalized spending insights.",
    keyAchivements: [
      "Trained a TensorFlow ML model to forecast user spending based on historical financial transaction data.",
      "Delivered a cross-platform Android application with real-time budget alerts and customized financial advice.",
      "Engineered clean user interface components for transaction logging, category breakdown, and budget projections."
    ],
    metrics: "Predictive ML spending alerts",
    githubUrl: "https://github.com/nishwithav0364",
    category: "AI / ML",
    featured: true
  },
  {
    id: "ai-portfolio-agent",
    title: "Interactive AI Representative Portfolio",
    subtitle: "React + Express + Gemini 3.6 Flash",
    techStack: ["React", "TypeScript", "Express.js", "@google/genai", "Gemini 3.6 Flash", "Tailwind CSS"],
    description: "Interactive personal portfolio embedded with an AI Representative powered by Gemini 3.6 Flash. Features real-time resume Q&A, recruiter Job Fit Analyzer, and custom interview scenario generation.",
    keyAchivements: [
      "Integrated Gemini 3.6 Flash server-side with structured prompt engineering based on Nishwitha's resume.",
      "Implemented a Job Description Fit Analyzer tool providing recruiter-ready alignment scores and skill gap insights.",
      "Designed a desktop and mobile responsive interface with motion animations and high contrast dark/light theme."
    ],
    metrics: "Live Gemini 3.6 Flash AI integration",
    githubUrl: "https://github.com/nishwithav0364",
    category: "Full-Stack",
    featured: true
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B.E. Information Science and Engineering",
    institution: "Maharaja Institute of Technology Mysore, Mandya",
    year: "2026",
    location: "Mysore / Mandya, Karnataka",
    grade: "CGPA: 8.88 / 10.0"
  },
  {
    degree: "Pre-University Course (Science)",
    institution: "Unity PU College, Nanjangud",
    year: "2022",
    location: "Nanjangud, Karnataka",
    grade: "87.6%"
  },
  {
    degree: "SSLC (10th Standard)",
    institution: "Carmel English School, Nanjangud (KSEEB)",
    year: "2020",
    location: "Nanjangud, Karnataka",
    grade: "91.4%"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Joy of Computing using Python", issuer: "NPTEL", type: "National Certification" },
  { title: "Hate Speech Detection (Data Science)", issuer: "1stop", type: "Data Science Specialization" },
  { title: "HTML, CSS, JavaScript, React", issuer: "Udemy", type: "Full Stack Web Development" },
  { title: "React Native (Mobile Development)", issuer: "Udemy", type: "Mobile Engineering" },
  { title: "AI for Beginners", issuer: "HP LIFE", type: "Artificial Intelligence Essentials" }
];

export const STRENGTHS = [
  "Fast learner, self-directed",
  "Cross-functional collaborator",
  "Agile & iterative mindset",
  "Strong problem-solving focus"
];
