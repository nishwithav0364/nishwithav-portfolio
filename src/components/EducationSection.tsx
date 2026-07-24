import React from 'react';
import { EDUCATION_LIST, CERTIFICATIONS, STRENGTHS } from '../data/resumeData';
import { GraduationCap, Award, CheckCircle2, Sparkles, MapPin, Calendar } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 relative bg-slate-900/60 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 border border-purple-500/30 text-purple-300">
            <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
            <span>Academic Background & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Certifications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Strong academic track record in Information Science & Engineering with continuous learning through recognized industry certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Education Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-base font-bold text-white mb-2">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <span>Academic Education</span>
            </div>

            <div className="space-y-4">
              {EDUCATION_LIST.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {edu.degree}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 w-fit">
                      {edu.grade}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-indigo-400">
                    {edu.institution}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {edu.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Strengths (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Certifications Card */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-white">
                <Award className="w-5 h-5 text-amber-400" />
                <span>Certifications & Training</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3.5">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3">
                    <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-white">{cert.title}</div>
                      <div className="text-[11px] text-slate-400">Issued by {cert.issuer} {cert.type ? `• ${cert.type}` : ''}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths Card */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-white">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>Core Engineering Strengths</span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-2 gap-3">
                {STRENGTHS.map((strength, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-800/40 text-xs font-semibold text-slate-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
