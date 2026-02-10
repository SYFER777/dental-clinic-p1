
import React, { useState, useEffect, useCallback } from 'react';
import { Language, Theme } from './types';
import { CONTENT } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSignals from './components/TrustSignals';
import DoctorProfile from './components/DoctorProfile';
import Services from './components/Services';
import ClinicShowcase from './components/ClinicShowcase';
import Testimonials from './components/Testimonials';
import AppointmentSection from './components/AppointmentSection';
import Footer from './components/Footer';
import SmileAssistant from './components/SmileAssistant';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [isScrolled, setIsScrolled] = useState(false);

  // Sync theme with document element for global Tailwind dark mode support
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const content = CONTENT[lang];

  return (
    <div className="min-h-screen selection:bg-teal-500/30 dark:selection:bg-teal-500/40">
      <Navbar 
        lang={lang} 
        theme={theme} 
        isScrolled={isScrolled} 
        toggleLang={toggleLang} 
        toggleTheme={toggleTheme} 
        content={content.nav}
      />
      
      <main className="space-y-0">
        <section id="hero" className="theme-animate">
          <Hero content={content.hero} />
        </section>

        <section id="trust" className="py-20 md:py-32 bg-slate-50 dark:bg-zinc-900/20 border-y border-slate-100 dark:border-white/5 theme-animate">
          <TrustSignals content={content.trust} />
        </section>

        <section id="about" className="py-24 md:py-40 px-4 theme-animate">
          <DoctorProfile content={content.doctor} />
        </section>

        <section id="services" className="py-24 md:py-40 px-4 bg-teal-50/10 dark:bg-zinc-900/40 theme-animate border-y border-transparent dark:border-white/5">
          <Services content={content.services} />
        </section>

        <section id="showcase" className="py-24 md:py-40 px-4 theme-animate">
          <ClinicShowcase content={content.showcase} />
        </section>

        <section id="testimonials" className="py-24 md:py-40 px-4 bg-slate-50 dark:bg-zinc-900/20 theme-animate">
          <Testimonials lang={lang} />
        </section>

        <section id="book" className="py-24 md:py-40 px-4 theme-animate">
          <AppointmentSection content={content.appointment} />
        </section>
      </main>

      <Footer content={content.footer} />
      
      {/* Sticky Mobile CTA - Refined Monochrome Version */}
      <div className="md:hidden fixed bottom-5 left-5 right-5 z-50 animate-pop-up">
        <div className="bg-slate-950 dark:bg-zinc-900 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] rounded-3xl flex gap-2.5 p-2 border border-white/10 backdrop-blur-2xl theme-animate">
          <a 
            href="tel:+919876543210" 
            className="flex-[1.2] bg-teal-600 text-white text-center py-3.5 rounded-2xl font-black text-xs shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            {lang === 'en' ? 'Call Now' : 'कॉल करें'}
          </a>
          <button 
            onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })} 
            className="flex-1 bg-white dark:bg-white text-black py-3.5 rounded-2xl font-black text-xs active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            {lang === 'en' ? 'Book' : 'बुक करें'}
          </button>
        </div>
      </div>

      {/* AI Assistant */}
      <SmileAssistant lang={lang} theme={theme} />
    </div>
  );
};

export default App;
