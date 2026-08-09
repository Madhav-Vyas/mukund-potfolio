import React, { useEffect } from 'react';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import LeetcodeProgress from './components/sections/LeetcodeProgress';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';
import Footer from './components/layout/Footer';
import { useAppStore } from './store/useAppStore';

function App() {
  const initTheme = useAppStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 dark:bg-slate-950 dark:text-slate-100 selection:bg-sky-500/20 selection:text-sky-400">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <LeetcodeProgress />
        <Projects />
        <Experience />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}

export default App;
