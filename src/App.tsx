import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AiAgentModal } from './components/AiAgentModal';
import { ResumeModal } from './components/ResumeModal';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Bot, Sparkles } from 'lucide-react';

function MainAppContent() {
  const [isAiAgentOpen, setIsAiAgentOpen] = useState(false);
  const [initialAiPrompt, setInitialAiPrompt] = useState<string | undefined>(undefined);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const { bgMain, textMain } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenAiWithPrompt = (prompt: string) => {
    setInitialAiPrompt(prompt);
    setIsAiAgentOpen(true);
  };

  return (
    <div className={`min-h-screen ${bgMain} ${textMain} font-sans selection:bg-indigo-500 selection:text-white relative transition-colors duration-300`}>
      
      {/* Navigation Header */}
      <Navbar
        onOpenAiAgent={() => {
          setInitialAiPrompt(undefined);
          setIsAiAgentOpen(true);
        }}
        onOpenResume={() => setIsResumeOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Page Sections */}
      <main>
        <Hero
          onOpenAiAgent={() => {
            setInitialAiPrompt(undefined);
            setIsAiAgentOpen(true);
          }}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <SkillsSection />

        <ExperienceSection />

        <ProjectsSection />

        <EducationSection />

        <ContactSection onOpenAiAgentWithPrompt={handleOpenAiWithPrompt} />
      </main>

      {/* Footer */}
      <Footer
        onOpenAiAgent={() => {
          setInitialAiPrompt(undefined);
          setIsAiAgentOpen(true);
        }}
      />

      {/* Floating Action Button for AI Agent */}
      <button
        id="floating-ai-agent-btn"
        onClick={() => {
          setInitialAiPrompt(undefined);
          setIsAiAgentOpen(true);
        }}
        className="fixed bottom-6 right-6 z-30 p-4 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-2xl shadow-indigo-600/40 hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group border border-indigo-400/40"
        title="Ask Nishwitha's AI Agent"
        aria-label="Ask Nishwitha's AI Agent"
      >
        <Bot className="w-6 h-6 animate-pulse" />
        <span className="hidden group-hover:inline-block font-bold text-xs pr-1">
          Chat with AI Agent
        </span>
      </button>

      {/* Modals */}
      <AiAgentModal
        isOpen={isAiAgentOpen}
        onClose={() => setIsAiAgentOpen(false)}
        initialPrompt={initialAiPrompt}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainAppContent />
    </ThemeProvider>
  );
}
