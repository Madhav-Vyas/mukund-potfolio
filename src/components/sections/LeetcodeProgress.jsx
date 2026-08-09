import React, { useState } from "react";
import CodeIcon from "@mui/icons-material/Code";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { portfolioData } from "../../data/portfolioData";

const LeetcodeProgress = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = portfolioData.leetcodeProgress;

  return (
    <section
      className="py-24 bg-white dark:bg-[#0f172a] border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
      id="leetcode"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left / Info Column */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-500 dark:text-amber-400 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Coding & Database Mastery
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4 flex items-center gap-3">
              <span>{data.title}</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              {data.description}
            </p>

            {/* Key Problem Solving Highlights */}
            <div className="space-y-3 mb-8">
              {data.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
                >
                  <div className="text-amber-500 flex items-center justify-center">
                    <CheckCircleOutlinedIcon fontSize="small" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Crisp HD Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-center">
                <div className="text-xl sm:text-2xl font-bold text-amber-500">
                  156
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Problems Solved
                </div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-center">
                <div className="text-xl sm:text-2xl font-bold text-sky-500">
                  156
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  MySQL Queries
                </div>
              </div>
              <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-center">
                <div className="text-xl sm:text-2xl font-bold text-teal-500">
                  35
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  PostgreSQL Queries
                </div>
              </div>
            </div>

            {/* Profile CTA Button */}
            <div className="flex flex-wrap gap-4 text-slate-500">
              <a
                href={data.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center gap-2 cursor-pointer text-sm"
              >
                <CodeIcon fontSize="small" />
                <span className="">
                  Visit LeetCode Profile (@{data.username})
                </span>
                <OpenInNewIcon fontSize="small" className="text-xs" />
              </a>
            </div>
          </div>

          {/* Right / Screenshot Container with Lightbox Preview */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative group rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
              {/* Card Window Header */}
              <div className="px-4 py-3 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 ml-2">
                    leetcode.com/{data.username}
                  </span>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-slate-400 hover:text-amber-400 transition-colors p-1 cursor-pointer"
                  title="Expand Fullscreen"
                  aria-label="Expand Fullscreen"
                >
                  <FullscreenIcon fontSize="small" />
                </button>
              </div>

              {/* Screenshot Image with Sharp Rendering */}
              <div
                className="relative overflow-hidden bg-[#1a1a1a] cursor-pointer p-1"
                onClick={() => setIsModalOpen(true)}
              >
                <img
                  src={data.image}
                  alt="Mukund Vyas LeetCode Progress and Problem Solving"
                  className="w-full h-auto object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-500 filter contrast-[1.05] brightness-[1.02]"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="px-4 py-2 rounded-xl bg-slate-900/90 text-white border border-slate-700/80 shadow-2xl flex items-center gap-2 text-xs font-semibold">
                    <FullscreenIcon
                      fontSize="small"
                      className="text-amber-400"
                    />
                    <span>Click to Inspect Full HD Screenshot</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for LeetCode Screenshot */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div>
                <h4 className="text-white font-bold text-base sm:text-lg">
                  LeetCode Activity & Progress Proof
                </h4>
                <p className="text-xs text-slate-400">@{data.username}</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="overflow-auto max-h-[calc(90vh-80px)] p-4 bg-slate-950 flex items-center justify-center">
              <img
                src={data.image}
                alt="LeetCode Progress High Resolution"
                className="w-full h-auto object-contain rounded-lg filter contrast-[1.05]"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LeetcodeProgress;
