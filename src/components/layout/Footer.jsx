import React from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CodeIcon from '@mui/icons-material/Code';
import EmailIcon from '@mui/icons-material/Email';
import { portfolioData } from '../../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#070b12] border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <p className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
            <span>{portfolioData.personalInfo.name}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
          </p>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">Data Analyst • Power BI • SQL • Advanced Excel</p>
        </div>

        <div className="flex items-center gap-3.5">
          <a 
            href={portfolioData.personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/30 transition-all shadow-sm"
            aria-label="LinkedIn"
            title="LinkedIn Profile"
          >
            <LinkedInIcon fontSize="small" />
          </a>
          <a 
            href={portfolioData.personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/30 transition-all shadow-sm"
            aria-label="GitHub"
            title="GitHub Profile"
          >
            <GitHubIcon fontSize="small" />
          </a>
          <a 
            href={portfolioData.personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-500 hover:border-amber-500/30 transition-all shadow-sm"
            aria-label="LeetCode"
            title="LeetCode Profile"
          >
            <CodeIcon fontSize="small" />
          </a>
          <a 
            href={`mailto:${portfolioData.personalInfo.email}`}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/30 transition-all shadow-sm"
            aria-label="Email"
            title="Send Email"
          >
            <EmailIcon fontSize="small" />
          </a>
        </div>

        <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center md:text-right">
          &copy; {new Date().getFullYear()} Mukund Vyas. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
