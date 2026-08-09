import React, { useState } from 'react';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import { portfolioData } from '../../data/portfolioData';

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openImageModal = (image, title) => {
    setSelectedImage({ image, title });
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-[#0b0f19] transition-colors duration-300" id="projects">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
            Case Studies & BI Dashboards
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">Featured Analytics Projects</h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Showcasing real-world data problem-solving through ETL pipelines, complex SQL queries, and interactive BI dashboards. Click any dashboard to inspect in full HD.
          </p>
        </div>
        
        <div className="space-y-20">
          {portfolioData.projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`flex flex-col gap-10 lg:gap-14 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800/90 rounded-3xl p-6 sm:p-10 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all`}
            >
              
              {/* Project Image / Dashboard Preview with Window Chrome */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl relative group flex flex-col">
                  
                  {/* Dashboard Window Header Bar */}
                  <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800/90 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                      {project.downloadUrl?.endsWith('.docx') 
                        ? `${project.title.toLowerCase().replace(/\s+/g, '-')}.sql` 
                        : `${project.title.toLowerCase().replace(/\s+/g, '-')}.pbix`}
                    </span>
                    {project.image ? (
                      <button 
                        onClick={() => openImageModal(project.image, project.title)}
                        className="text-slate-400 hover:text-sky-500 transition-colors p-0.5 cursor-pointer"
                        title="View Fullscreen"
                        aria-label="View Fullscreen"
                      >
                        <FullscreenIcon fontSize="small" />
                      </button>
                    ) : (
                      <div className="w-4"></div>
                    )}
                  </div>

                  {/* Dashboard Image / Visual Container */}
                  <div className="aspect-[16/10] relative overflow-hidden bg-slate-950 flex items-center justify-center">
                    {project.image ? (
                      <>
                        <img 
                          src={project.image} 
                          alt={`${project.title} - Power BI Dashboard`}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 filter contrast-[1.02] cursor-pointer"
                          loading="lazy"
                          onClick={() => openImageModal(project.image, project.title)}
                        />

                        {/* Interactive Click-to-Zoom Hover Overlay */}
                        <div 
                          onClick={() => openImageModal(project.image, project.title)}
                          className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer backdrop-blur-[2px]"
                        >
                          <div className="px-4 py-2 rounded-xl bg-slate-900/90 text-white border border-slate-700/80 shadow-2xl flex items-center gap-2 text-xs font-semibold">
                            <FullscreenIcon fontSize="small" className="text-sky-400" />
                            <span>Click to Inspect Full HD Dashboard</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center p-8">
                        <div className="text-center">
                          <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 mb-3 mx-auto">
                            <InsertChartOutlinedIcon fontSize="large" />
                          </div>
                          <p className="font-semibold text-white text-sm sm:text-base">Query Analysis & Reporting</p>
                          <p className="text-xs text-slate-400 mt-1">PostgreSQL Operations Case Study</p>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>

              {/* Project Details */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                
                {/* Tool Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {(project.tools || project.tags || []).map((tool, i) => (
                    <span key={i} className="px-3 py-1 bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider rounded-lg">
                      {tool}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">{project.title}</h3>
                
                {project.downloadUrl && (
                  <div className="mb-6">
                    <a 
                      href={project.downloadUrl}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <DownloadIcon fontSize="small" />
                      <span>{project.downloadLabel || "Download .pbix Report File"}</span>
                    </a>
                  </div>
                )}
                
                <div className="space-y-5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                      The Problem
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">{project.problem}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1.5 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                      Analysis & Architecture
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">{project.analysis}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      Business Value & Insights
                    </h4>
                    <div className="bg-slate-50 dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 p-4 rounded-xl">
                      <p className="text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium leading-relaxed">{project.impact}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Technical Execution</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.toolsUsed.map((skill, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                          <span className="text-sky-500 mt-0.5 font-bold">•</span>
                          <span className="leading-tight">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
              
            </div>
          ))}
        </div>
        
      </div>

      {/* Fullscreen HD Image Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={closeImageModal}
        >
          <div 
            className="relative max-w-6xl w-full max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div>
                <h4 className="text-white font-bold text-base sm:text-lg">{selectedImage.title}</h4>
                <p className="text-xs text-slate-400">High-Resolution Dashboard View</p>
              </div>
              <button 
                onClick={closeImageModal}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Modal Image Container */}
            <div className="overflow-auto max-h-[calc(90vh-80px)] p-2 bg-slate-950 flex items-center justify-center">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title} 
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;
