import React from 'react';
import { Language, Theme } from '../types';

interface NavbarProps {
  lang: Language;
  theme: Theme;
  isScrolled: boolean;
  toggleLang: () => void;
  toggleTheme: () => void;
  content: {
    services: string;
    showcase: string;
    testimonials: string;
    book: string;
    langLabel: string;
  };
}

const Navbar: React.FC<NavbarProps> = ({ lang, theme, isScrolled, toggleLang, toggleTheme, content }) => {
  const btnBase = "transition-all duration-300 ease-in-out active:scale-95 flex items-center justify-center";
  
  const navLinks = [
    { id: 'services', label: content.services },
    { id: 'showcase', label: content.showcase },
    { id: 'testimonials', label: content.testimonials },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-1 px-1.5 md:py-2 md:px-4' : 'py-2 px-2 md:py-6 md:px-8'}`}>
      <div className={`max-w-7xl mx-auto glass rounded-2xl md:rounded-3xl border border-white/30 dark:border-zinc-800/50 flex items-center justify-between px-2 py-1.5 md:px-6 md:py-2.5 transition-all duration-700 ${isScrolled ? 'shadow-2xl translate-y-0' : 'shadow-none'}`}>
        
        {/* Logo Section - Responsive & Corner Focused */}
        <div 
          className={`flex items-center gap-2 md:gap-3 cursor-pointer group ${btnBase}`} 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 md:w-10 md:h-10 bg-black dark:bg-white rounded-full flex items-center justify-center text-white dark:text-black font-bold shadow-lg group-hover:rotate-12 transition-transform duration-500 flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="font-black text-[14px] md:text-2xl tracking-tighter text-black dark:text-white transition-colors duration-1000 whitespace-nowrap">
            Priyam Dentals
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 font-bold text-slate-950 dark:text-white">
          {navLinks.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              className={`px-4 py-2 rounded-xl text-base hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-teal-600 dark:hover:text-accent-purpleLight whitespace-nowrap ${btnBase}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 md:gap-4">
          
          {/* Enhanced Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="relative w-10 h-6 md:w-16 md:h-8 rounded-full bg-slate-200 dark:bg-zinc-800 p-1 flex items-center transition-all duration-1000 shadow-inner group overflow-hidden"
            aria-label="Toggle Theme"
          >
            <div 
              className={`absolute top-1 bottom-1 w-4 h-4 md:w-7 md:h-6 rounded-full bg-white dark:bg-accent-dark shadow-md transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${theme === 'dark' ? 'translate-x-4 md:translate-x-7' : 'translate-x-0'}`}
            ></div>
            
            <div className="relative flex justify-between w-full px-0.5 md:px-1 z-10 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 md:h-4.5 md:w-4.5 transition-all duration-1000 ${theme === 'light' ? 'text-teal-600 scale-110' : 'text-zinc-500 scale-75'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 md:h-4.5 md:w-4.5 transition-all duration-1000 ${theme === 'dark' ? 'text-white scale-110' : 'text-zinc-500 scale-75'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.654z" />
              </svg>
            </div>
          </button>

          {/* Language Toggle */}
          <button 
            onClick={toggleLang}
            className={`group px-2 py-1.5 md:px-4 md:py-2 rounded-xl bg-slate-900 dark:bg-zinc-800 text-white text-[10px] md:text-xs font-bold border border-transparent hover:bg-black dark:hover:bg-accent-dark shadow-md ${btnBase}`}
          >
            <span className="hidden md:inline mr-1">{content.langLabel}</span>
            <span className="md:hidden uppercase">{lang === 'en' ? 'HI' : 'EN'}</span>
          </button>
          
          {/* Primary CTA */}
          <a 
            href="#book"
            className={`bg-teal-600 dark:bg-white text-white dark:text-black px-3 py-2 md:px-7 md:py-3 rounded-xl md:rounded-2xl font-black text-[10px] md:text-sm shadow-xl hover:bg-teal-700 dark:hover:bg-zinc-100 ${btnBase}`}
          >
            <span className="hidden xs:inline">{content.book}</span>
            <span className="xs:hidden uppercase">{lang === 'en' ? 'Book' : 'बुक'}</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;