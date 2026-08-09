import React from 'react';
import { portfolioData } from '../../data/portfolioData';

const About = () => {
  return (
    <section className="py-24 bg-white dark:bg-[#0f172a] border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
            Background & Value
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-8">About Me</h2>
          
          <div className="space-y-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            <p>
              I am a Data Analyst with hands-on experience in <span className="font-semibold text-slate-900 dark:text-white">SQL (PostgreSQL, MySQL), Power BI, Tableau, DAX, Power Query, and Advanced Excel</span>. My expertise lies in building dashboards, KPI reports, and uncovering data-driven insights across HR, healthcare, and sales datasets.
            </p>
            <p>
              Backed by <span className="font-semibold text-slate-900 dark:text-white">5 years as a Mathematics and Accountancy educator</span> analyzing performance data for 1,000+ students, I apply structured, data-driven assessment to identify trends and learning gaps. This unique background provides a strong foundation in analytical rigor, numerical accuracy, and clear stakeholder communication directly transferable to data analysis and business reporting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
