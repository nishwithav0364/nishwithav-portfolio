import React from 'react';
import { Bot, FileText, Github, Linkedin, Mail, Phone, MapPin, Sparkles, ArrowRight, Code, Brain, Database, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';

interface HeroProps {
  onOpenAiAgent: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAiAgent, onOpenResume }) => {
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Accent Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Open to Remote & Relocation
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Name & Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-indigo-500 bg-clip-text text-transparent">Nishwitha V</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300 leading-snug">
                Software Engineer <span className="text-cyan-400">|</span> Full Stack Developer <span className="text-cyan-400">|</span> AI & Data Engineering
              </p>
            </div>

            {/* Professional Summary */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.summary}
            </p>

            {/* Highlight Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-center">
                <Code className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <div className="text-sm font-bold text-white">Full Stack</div>
                <div className="text-[11px] text-slate-400">MERN & Python</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-center">
                <Brain className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                <div className="text-sm font-bold text-white">Generative AI</div>
                <div className="text-[11px] text-slate-400">Gemini & TensorFlow</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-center">
                <Cpu className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <div className="text-sm font-bold text-white">Android Dev</div>
                <div className="text-[11px] text-slate-400">Kotlin & Compose</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-center">
                <Database className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <div className="text-sm font-bold text-white">8.88 CGPA</div>
                <div className="text-[11px] text-slate-400">B.E. Info Science</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                id="hero-ai-chat-btn"
                onClick={onOpenAiAgent}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-xl shadow-indigo-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkles className="w-5 h-5 text-cyan-200" />
                <span>Chat with My AI Agent</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all hover:border-slate-600"
              >
                <FileText className="w-4.5 h-4.5 text-cyan-400" />
                <span>View / Print Resume</span>
              </button>
            </div>

            {/* Social Links Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
              <span className="text-slate-500">Connect directly:</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                id="hero-github-link"
              >
                <Github className="w-4 h-4 text-white" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                id="hero-linkedin-link"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                id="hero-email-link"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>

          </div>

          {/* AI Interactive Banner Card */}
          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
              
              <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
                
                {/* Agent Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md">
                        <Bot className="w-6 h-6" />
                      </div>
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-900 rounded-full" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-base flex items-center gap-2">
                        Nishwitha's AI Agent
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          Gemini 3.6
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">Interactive Resume & Recruiter Matcher</div>
                    </div>
                  </div>
                </div>

                {/* Simulated Conversation Preview */}
                <div className="space-y-3 font-sans">
                  <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300 space-y-1">
                    <div className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Recruiter Sample Question</div>
                    <p className="font-medium">"Tell me about Nishwitha's experience with Generative AI & Gemini API."</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-indigo-950/40 border border-indigo-800/50 text-xs text-slate-200 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-cyan-400">
                      <Sparkles className="w-3 h-3" />
                      AI Representative Answer
                    </div>
                    <p className="leading-relaxed text-slate-300">
                      "At MindMatrix.io, Nishwitha built Android apps in Kotlin and Jetpack Compose, integrating live generative AI features using Google AI Studio and the Gemini API, combined with Firebase Firestore and Google Cloud Labs."
                    </p>
                  </div>
                </div>

                {/* Quick Interactive Prompt Buttons */}
                <div className="pt-2 space-y-2">
                  <div className="text-xs font-semibold text-slate-400">Try quick questions:</div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={onOpenAiAgent}
                      id="hero-quick-prompt-1"
                      className="w-full text-left px-3.5 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-xs text-slate-300 hover:text-white transition-colors flex items-center justify-between group"
                    >
                      <span>📊 What's her MERN + Python Analytics project?</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </button>

                    <button
                      onClick={onOpenAiAgent}
                      id="hero-quick-prompt-2"
                      className="w-full text-left px-3.5 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-xs text-slate-300 hover:text-white transition-colors flex items-center justify-between group"
                    >
                      <span>🎯 Paste Job Description to check match score (%)</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                    </button>
                  </div>
                </div>

                {/* Call To Action */}
                <button
                  id="hero-launch-agent-modal"
                  onClick={onOpenAiAgent}
                  className="w-full py-3 rounded-xl bg-indigo-600/90 hover:bg-indigo-600 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Bot className="w-4 h-4" />
                  <span>Launch Full Interactive AI Agent</span>
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
