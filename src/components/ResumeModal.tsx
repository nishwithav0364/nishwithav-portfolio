import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES, EXPERIENCES, PROJECTS, EDUCATION_LIST, CERTIFICATIONS, STRENGTHS } from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[92vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header Controls */}
        <div className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
            <h3 className="text-white font-bold text-sm sm:text-base">Nishwitha V - Resume Document</h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              id="resume-print-btn"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              id="resume-close-btn"
              className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Paper View */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-slate-950 print:bg-white print:text-black font-sans space-y-6">
          <div className="max-w-3xl mx-auto bg-slate-900 print:bg-white p-6 sm:p-8 rounded-2xl border border-slate-800 print:border-none shadow-xl print:shadow-none space-y-6">
            
            {/* Resume Header */}
            <div className="text-center pb-6 border-b border-slate-800 print:border-slate-300 space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white print:text-black uppercase">
                {PERSONAL_INFO.name}
              </h1>
              <div className="text-sm font-semibold text-indigo-400 print:text-indigo-800">
                {PERSONAL_INFO.title}
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-300 print:text-slate-700">
                <span>{PERSONAL_INFO.location}</span>
                <span>•</span>
                <span>{PERSONAL_INFO.phone}</span>
                <span>•</span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">{PERSONAL_INFO.email}</a>
                <span>•</span>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
                <span>•</span>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              </div>
              <div className="text-[11px] font-medium text-slate-400 print:text-slate-600 pt-1">
                {PERSONAL_INFO.relocationStatus}
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 print:text-indigo-900 pb-1 border-b border-slate-800 print:border-slate-300">
                Professional Summary
              </h2>
              <p className="text-xs leading-relaxed text-slate-300 print:text-slate-800">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 print:text-indigo-900 pb-1 border-b border-slate-800 print:border-slate-300">
                Experience
              </h2>
              {EXPERIENCES.map((exp, idx) => (
                <div key={idx} className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-100 print:text-slate-900">
                    <span>{exp.role} – {exp.company}</span>
                    <span className="text-slate-400 print:text-slate-600 font-normal">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 print:text-slate-700 pl-1">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 print:text-indigo-900 pb-1 border-b border-slate-800 print:border-slate-300">
                Projects
              </h2>
              {PROJECTS.map((proj, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-100 print:text-slate-900">
                    <span>{proj.title}</span>
                    <span className="text-slate-400 print:text-slate-600 font-normal">{proj.subtitle}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 print:text-slate-700 pl-1">
                    {proj.keyAchivements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 print:text-indigo-900 pb-1 border-b border-slate-800 print:border-slate-300">
                Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-slate-800">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <div key={idx}>
                    <span className="font-bold text-slate-200 print:text-slate-900">{cat.category}: </span>
                    <span>{cat.skills.map((s) => s.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 print:text-indigo-900 pb-1 border-b border-slate-800 print:border-slate-300">
                Education
              </h2>
              <div className="space-y-1.5 text-xs text-slate-300 print:text-slate-800">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-baseline">
                    <div>
                      <span className="font-bold text-slate-200 print:text-slate-900">{edu.degree}</span>
                      <span className="text-slate-400 print:text-slate-600"> — {edu.institution}</span>
                    </div>
                    <span className="font-semibold text-slate-200 print:text-slate-900">{edu.grade} ({edu.year})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 print:text-indigo-900 pb-1 border-b border-slate-800 print:border-slate-300">
                Certifications
              </h2>
              <ul className="list-disc list-inside text-xs text-slate-300 print:text-slate-800 space-y-1">
                {CERTIFICATIONS.map((cert, idx) => (
                  <li key={idx}>
                    <span className="font-semibold text-slate-200 print:text-slate-900">{cert.title}</span> — {cert.issuer}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
