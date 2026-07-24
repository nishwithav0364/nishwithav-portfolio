import React, { useState, useEffect } from 'react';
import { Bot, FileText, Github, Linkedin, Mail, Menu, X, Sparkles, MapPin, Briefcase } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenAiAgent: () => void;
  onOpenResume: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAiAgent, onOpenResume, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { mode } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? mode === 'light'
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
            : 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Name */}
        <a
          href="#about"
          onClick={(e) => { e.preventDefault(); scrollTo('about'); }}
          className="flex items-center gap-3 group"
          id="logo-brand-link"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            N
          </div>
          <div>
            <div className={`font-bold text-lg tracking-tight transition-colors flex items-center gap-2 ${
              mode === 'light' ? 'text-slate-900 group-hover:text-indigo-600' : 'text-white group-hover:text-cyan-400'
            }`}>
              Nishwitha V
              <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" title="Available for opportunities" />
            </div>
            <div className={`text-xs font-medium ${mode === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>Software & AI Engineer</div>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md ${
          mode === 'light'
            ? 'bg-slate-100/80 border-slate-200'
            : 'bg-slate-800/60 border-slate-700/50'
        }`} id="desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link.id}
              id={`nav-item-${link.id}`}
              onClick={() => scrollTo(link.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeSection === link.id
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md'
                  : mode === 'light'
                  ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA Buttons & Theme Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />

          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              mode === 'light'
                ? 'text-slate-700 bg-white hover:bg-slate-100 border border-slate-300'
                : 'text-slate-200 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-slate-600'
            }`}
          >
            <FileText className="w-4 h-4 text-cyan-500" />
            <span>Resume</span>
          </button>

          <button
            id="nav-ai-agent-btn"
            onClick={onOpenAiAgent}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4 text-cyan-200 animate-spin-slow" />
            <span>AI Agent Chat</span>
          </button>
        </div>

        {/* Mobile menu trigger button */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />

          <button
            id="mobile-ai-btn"
            onClick={onOpenAiAgent}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500"
          >
            <Bot className="w-4 h-4" />
            <span>AI</span>
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-xl border ${
              mode === 'light'
                ? 'text-slate-700 bg-white border-slate-300'
                : 'text-slate-300 bg-slate-800 border-slate-700'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-${link.id}`}
                onClick={() => scrollTo(link.id)}
                className="text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              id="mobile-resume-btn"
              onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 border border-slate-700"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>View Resume (PDF)</span>
            </button>

            <button
              id="mobile-ai-agent-full-btn"
              onClick={() => { setMobileMenuOpen(false); onOpenAiAgent(); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-600"
            >
              <Sparkles className="w-4 h-4" />
              <span>Talk to Nishwitha's AI Agent</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
