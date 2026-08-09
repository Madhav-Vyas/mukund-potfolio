import React from "react";
import DownloadIcon from "@mui/icons-material/Download";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedIcon from "@mui/icons-material/Verified";
import { portfolioData } from "../../data/portfolioData";

const Hero = () => {
  return (
    <section
      className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 transition-colors duration-300"
      id="hero"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/10 dark:bg-sky-500/15 blur-[120px] rounded-full pointer-events-none -z-0"></div>
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-blue-600/10 dark:bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none -z-0"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-14 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Data Analyst Roles
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-slate-900 dark:text-white">
              Turning raw data into <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 dark:from-sky-400 dark:via-blue-400 dark:to-teal-300">
                strategic business decisions.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-normal">
              I'm{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {portfolioData.personalInfo.name}
              </span>
              , a Data Analyst specializing in SQL, Power BI, and Advanced
              Excel. I build scalable dashboards and extract actionable insights
              to drive revenue, retention, and operational efficiency.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-sky-600/20 flex items-center justify-center gap-2 group cursor-pointer"
              >
                View Analytics Projects
                <ArrowForwardIcon
                  className="group-hover:translate-x-1 transition-transform"
                  fontSize="small"
                />
              </a>
              <a
                href={portfolioData.personalInfo.resumeUrl}
                download="Mukund_Vyas_Data_Analyst_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <DownloadIcon fontSize="small" />
                Download Resume
              </a>
            </div>

            {/* Quick Metrics Bar */}
            {/* <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-3 gap-6 text-center lg:text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">5+</div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">Years Analytics & Education</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">1,000+</div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">Records & Cohorts Analyzed</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">100%</div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">Query Accuracy</div>
              </div>
            </div> */}
          </div>

          {/* Profile Photo Display with Rounded Circular Frame */}
          <div className="flex-1 w-full max-w-sm sm:max-w-md lg:max-w-none relative flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Outer Multi-Layer Glow Ring */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-sky-500 via-indigo-500 to-teal-400 rounded-full blur-xl opacity-35 group-hover:opacity-70 transition duration-700"></div>

              {/* Decorative Outer Border Ring */}
              <div className="relative p-1.5 sm:p-2 rounded-full bg-gradient-to-tr from-sky-500 via-blue-500 to-indigo-600 shadow-2xl">
                {/* Photo Circular Container */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-slate-900 border-4 border-white dark:border-slate-900 shadow-inner">
                  <img
                    src={portfolioData.personalInfo.profilePhoto}
                    alt={`${portfolioData.personalInfo.name} - Data Analyst`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter contrast-[1.03]"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating Status Badge: Top Right */}
              <div className="absolute top-2 -right-2 sm:right-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-700/80 rounded-2xl py-2 px-3.5 shadow-xl flex items-center gap-2">
                <VerifiedIcon className="text-sky-500" fontSize="small" />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                    Data Analyst
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    Power BI • SQL • Excel
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
