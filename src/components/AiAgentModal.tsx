import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, Sparkles, User, Briefcase, CheckCircle2, AlertCircle, RefreshCw, HelpCircle, ArrowUpRight, Copy, Check } from 'lucide-react';
import { ChatMessage, JobFitResult } from '../types';
import { PERSONAL_INFO } from '../data/resumeData';

interface AiAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const AiAgentModal: React.FC<AiAgentModalProps> = ({ isOpen, onClose, initialPrompt }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'jobfit'>('chat');
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Chat messages state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: `Hello! I'm Nishwitha V's official AI Portfolio Representative powered by Gemini 3.6 Flash. 

Ask me anything about Nishwitha's technical skills (Python, React, Kotlin, Gemini API, TensorFlow, Node.js), her internship at MindMatrix.io, or her software engineering projects!

You can also switch to the **Job Description Fit** tab to evaluate how well Nishwitha aligns with a specific job role!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Job Fit state
  const [jobDescription, setJobDescription] = useState('');
  const [jobFitResult, setJobFitResult] = useState<JobFitResult | null>(null);
  const [jobFitLoading, setJobFitLoading] = useState(false);
  const [jobFitError, setJobFitError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const quickPrompts = [
    "What are Nishwitha's core technical skills?",
    "Tell me about her Generative AI internship at MindMatrix.io",
    "How did she reduce reporting effort by 40% in her E-Commerce project?",
    "What models did she train using TensorFlow?",
    "Is she open to remote roles or relocation?"
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to communicate with AI server.');
      }

      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, agentMsg]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: `⚠️ Error: ${err.message || 'Could not fetch response. Please ensure GEMINI_API_KEY is active.'}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeJobFit = async () => {
    if (!jobDescription.trim() || jobFitLoading) return;
    setJobFitLoading(true);
    setJobFitError(null);

    try {
      const response = await fetch('/api/job-fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze job description.');
      }

      setJobFitResult(data);
    } catch (err: any) {
      setJobFitError(err.message || 'Error occurred during job fit analysis.');
    } finally {
      setJobFitLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="ai-agent-modal-container"
        className="relative w-full max-w-4xl h-[90vh] max-h-[800px] bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-bold text-base flex items-center gap-2">
                Nishwitha's AI Representative
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  Gemini 3.6 Flash
                </span>
              </div>
              <div className="text-xs text-slate-400">Ask questions, explore candidate skills, or analyze job description fit</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="close-ai-modal-btn"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close AI Agent Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 shrink-0">
          <button
            id="tab-chat-btn"
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'chat'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Interactive Q&A Chat</span>
          </button>

          <button
            id="tab-jobfit-btn"
            onClick={() => setActiveTab('jobfit')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'jobfit'
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Recruiter Job Description Matcher</span>
          </button>
        </div>

        {/* Tab Content 1: Chat */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-900/50">
            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white text-xs font-bold ${
                      msg.sender === 'user'
                        ? 'bg-slate-700'
                        : 'bg-gradient-to-tr from-indigo-600 to-cyan-500 shadow-md'
                    }`}
                  >
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-none'
                        : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none space-y-2'
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                    <div
                      className={`text-[10px] pt-1 ${
                        msg.sender === 'user' ? 'text-indigo-200 text-right' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                    <Bot className="w-4 h-4 animate-bounce" />
                  </div>
                  <div className="bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700/60 text-xs text-slate-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                    <span>Nishwitha's AI is analyzing your query...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Pills */}
            <div className="px-4 py-2 bg-slate-950/40 border-t border-slate-800/80 overflow-x-auto flex items-center gap-2 no-scrollbar shrink-0">
              <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap">Suggested:</span>
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-3 py-1 rounded-full text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700/80 text-slate-300 hover:text-white whitespace-nowrap transition-colors shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Box */}
            <div className="p-4 bg-slate-900 border-t border-slate-800 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask about Nishwitha's experience, skills, projects..."
                  className="flex-1 bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={loading || !inputMessage.trim()}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-xs sm:text-sm disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  <span>Send</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Tab Content 2: Recruiter Job Fit Analyzer */}
        {activeTab === 'jobfit' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-slate-900/50">
            <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2 text-white font-bold text-sm sm:text-base">
                <Briefcase className="w-5 h-5 text-cyan-400" />
                <span>Job Description Alignment & Candidate Analyzer</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Paste any job description below (Full Stack Engineer, Android App Developer, AI/ML Specialist, Python Developer, etc.). Gemini 3.6 Flash will parse Nishwitha's resume and calculate an instant match score, highlighting skill overlaps and recommending specific interview questions!
              </p>

              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste Job Title & Job Description here... (e.g., 'We are seeking a Full Stack Software Engineer skilled in React, Node.js, Python, and REST APIs to build scalable web applications...')"
                rows={5}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    setJobDescription(
                      `Role: Full Stack Software Engineer
Requirements:
- 0-2 years experience with JavaScript, Python, React.js, and Node.js
- Knowledge of REST API development, SQL, and database concepts
- Experience or interest in AI/ML integration (Gemini API, TensorFlow)
- Mobile app development (Android/Kotlin or React Native) is a plus
- Bachelor's degree in Computer Science or Information Science`
                    );
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white bg-slate-800 border border-slate-700"
                >
                  Insert Sample Full Stack JD
                </button>

                <button
                  onClick={handleAnalyzeJobFit}
                  disabled={jobFitLoading || !jobDescription.trim()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs sm:text-sm disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg"
                >
                  {jobFitLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-cyan-200" />
                      <span>Analyzing Fit...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-cyan-200" />
                      <span>Analyze Candidate Fit</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {jobFitError && (
              <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-3">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{jobFitError}</span>
              </div>
            )}

            {/* Results Display */}
            {jobFitResult && (
              <div className="space-y-5 animate-in fade-in duration-300">
                {/* Match Score Banner */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-800 via-indigo-950 to-slate-900 border border-indigo-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Candidate Match Verdict</div>
                    <div className="text-xl font-extrabold text-white">
                      {jobFitResult.matchPercentage >= 80
                        ? "Excellent Candidate Match!"
                        : jobFitResult.matchPercentage >= 60
                        ? "Strong Technical Alignment!"
                        : "Good Potential Match"}
                    </div>
                    <p className="text-xs text-slate-300 max-w-xl">{jobFitResult.overallAssessment}</p>
                  </div>

                  <div className="shrink-0 flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-900/80 border border-indigo-500/50 min-w-[120px]">
                    <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                      {jobFitResult.matchPercentage}%
                    </div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Match Index</div>
                  </div>
                </div>

                {/* Grid Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Directly Matched Skills */}
                  <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3">
                    <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Directly Matched Skills
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {jobFitResult.matchingSkills.map((skill, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bonus / Transferable Skills */}
                  <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3">
                    <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      Bonus & Fast-Adapt Skills
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {jobFitResult.missingOrBonusSkills.map((skill, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key Strengths Alignment */}
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3">
                  <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                    Why Nishwitha V is a strong fit for this role:
                  </div>
                  <ul className="space-y-2">
                    {jobFitResult.strengthsAlignment.map((strength, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Interview Questions */}
                <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/50 space-y-3">
                  <div className="text-xs font-bold text-indigo-200 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-indigo-400" />
                    Recommended Interview Questions for Nishwitha
                  </div>
                  <div className="space-y-2">
                    {jobFitResult.interviewQuestionsToAsk.map((q, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 flex items-start justify-between gap-3">
                        <span>{q}</span>
                        <button
                          onClick={() => handleCopy(q, i)}
                          className="p-1 text-slate-400 hover:text-white shrink-0"
                          title="Copy Question"
                        >
                          {copiedIndex === i ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
