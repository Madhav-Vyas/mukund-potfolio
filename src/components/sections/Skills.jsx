import React from 'react';
import { portfolioData } from '../../data/portfolioData';

const Skills = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#0b0f19] transition-colors duration-300" id="skills">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
            Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">Technical & Analytical Skills</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((skillGroup, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-6 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium rounded-lg hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
