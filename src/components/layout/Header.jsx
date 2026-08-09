import React, { useState, useEffect } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { useAppStore } from '../../store/useAppStore';
import { portfolioData } from '../../data/portfolioData';

const Header = () => {
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu, theme, toggleTheme } = useAppStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Problem Solving', href: '#leetcode' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
  ];

  const handleScrollToSection = (e, href) => {
    e.preventDefault();
    closeMobileMenu();
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <a 
          href="#" 
          className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1 group"
          onClick={(e) => handleScrollToSection(e, 'body')}
        >
          <span>MV</span>
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500 group-hover:scale-125 transition-transform"></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleScrollToSection(e, link.href)}
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
          >
            {theme === 'dark' ? (
              <LightModeOutlinedIcon fontSize="small" className="text-amber-400 hover:rotate-45 transition-transform" />
            ) : (
              <DarkModeOutlinedIcon fontSize="small" className="text-slate-700 hover:-rotate-12 transition-transform" />
            )}
          </button>

          <a 
            href={portfolioData.personalInfo.resumeUrl}
            download="Mukund_Vyas_Data_Analyst_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 text-white text-sm font-medium rounded-lg transition-all shadow-sm shadow-sky-500/10 cursor-pointer"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <LightModeOutlinedIcon fontSize="small" className="text-amber-400" />
            ) : (
              <DarkModeOutlinedIcon fontSize="small" className="text-slate-700" />
            )}
          </button>

          <button 
            className="text-slate-800 dark:text-slate-200 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" 
            onClick={toggleMobileMenu} 
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 shadow-xl py-5 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleScrollToSection(e, link.href)}
              className="text-base font-medium text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 py-2 border-b border-slate-100 dark:border-slate-900"
            >
              {link.name}
            </a>
          ))}
          <a 
            href={portfolioData.personalInfo.resumeUrl}
            download="Mukund_Vyas_Data_Analyst_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center px-4 py-3 bg-sky-600 hover:bg-sky-500 text-white text-base font-medium rounded-lg mt-2 transition-colors shadow-sm cursor-pointer"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
