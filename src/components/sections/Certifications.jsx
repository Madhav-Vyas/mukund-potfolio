import React from 'react';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import DownloadIcon from '@mui/icons-material/Download';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { portfolioData } from '../../data/portfolioData';

const Certifications = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-[#0b0f19] transition-colors duration-300" id="certifications">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
            Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">Professional Certifications</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
            Industry-recognized credentials in data analysis, SQL, and business intelligence. Download original certificate PDFs below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {portfolioData.certifications.map((cert) => (
            <div 
              key={cert.id} 
              className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xl transition-all duration-300 group h-full shadow-sm"
            >
              <div className="flex-1 flex flex-col">
                {/* Header Icon & Issuer Badge */}
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400 group-hover:scale-110 transition-transform">
                    <WorkspacePremiumIcon fontSize="medium" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-semibold tracking-wide">
                    {cert.issuer}
                  </span>
                </div>

                {/* Certificate Title */}
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug mb-3">
                  {cert.title}
                </h3>

                {/* Key Skills */}
                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {cert.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-slate-600 dark:text-slate-400 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Download / View Actions */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 mt-auto">
                {cert.pdfUrl ? (
                  <div className="flex items-center gap-2">
                    <a 
                      href={cert.pdfUrl}
                      download={cert.fileName || 'Certificate.pdf'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3 bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/20 border border-sky-200 dark:border-sky-500/30 text-sky-700 dark:text-sky-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      title="Download original Certificate PDF"
                    >
                      <DownloadIcon fontSize="small" className="text-xs" />
                      <span>Download PDF</span>
                    </a>
                    <a 
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="Preview in new tab"
                    >
                      <OpenInNewIcon fontSize="small" className="text-xs" />
                    </a>
                  </div>
                ) : (
                  <div className="py-2.5 px-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-xs font-medium text-center flex items-center justify-center gap-1.5">
                    <PictureAsPdfIcon fontSize="small" className="text-xs opacity-60" />
                    <span>Course Completion</span>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Certifications;
