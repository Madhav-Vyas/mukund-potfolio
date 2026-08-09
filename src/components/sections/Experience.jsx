import React from 'react';
import WorkOutlineIcon from '@mui/icons-material/WorkOutlineOutlined';
import SchoolIcon from '@mui/icons-material/School';
import { portfolioData } from '../../data/portfolioData';

const Experience = () => {
  return (
    <section className="py-24 bg-white dark:bg-[#0f172a] border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300" id="experience">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Work Experience */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-2.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-xl border border-sky-500/20">
                <WorkOutlineIcon />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Work Experience</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Industry internships & analytical roles</p>
              </div>
            </div>
            
            <div className="space-y-12">
              {portfolioData.experience.map((exp) => (
                <div key={exp.id} className="relative pl-6 border-l border-slate-200 dark:border-slate-800">
                  <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-sky-500 border-2 border-white dark:border-[#0f172a]"></span>
                  
                  <div className="mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{exp.title}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      <span className="font-semibold text-sky-600 dark:text-sky-400">{exp.company}</span>
                      <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
                      <span>{exp.period}</span>
                    </div>
                  </div>
                  
                  <ul className="mt-4 space-y-2.5">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5">
                        <span className="text-sky-500 mt-1 shrink-0 font-bold">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-2.5 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-xl border border-sky-500/20">
                <SchoolIcon />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Education</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Academic background</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {portfolioData.education.map((edu, i) => (
                <div 
                  key={i} 
                  className="bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">{edu.institution}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
