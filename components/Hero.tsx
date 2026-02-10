
import React, { useEffect, useState } from 'react';

interface HeroProps {
  content: {
    headline: string;
    subheadline: string;
    cta: string;
    ctaSecondary: string;
    isoCert: string;
    ratingText: string;
  };
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Slow Motion */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=100&w=3840" 
          alt="Modern Dental Clinic Interior" 
          className={`w-full h-full object-cover transition-transform duration-[20000ms] ease-linear ${loaded ? 'scale-110' : 'scale-100'}`}
        />
        {/* Improved Overlay Hierarchy */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-[#050505] dark:via-[#050505]/90 dark:to-[#050505]/20 theme-animate"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/20 dark:to-[#050505]/40 theme-animate"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 md:pt-40 pb-20">
        <div className={`max-w-3xl transition-all duration-1000 delay-300 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-teal-500/10 dark:bg-teal-500/20 backdrop-blur-md text-teal-700 dark:text-teal-400 font-black text-[10px] md:text-xs mb-8 border border-teal-500/20 theme-animate">
             <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.8)]"></span>
             {content.isoCert}
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-black text-slate-950 dark:text-white leading-[1.05] mb-6 md:mb-10 tracking-tight">
            {content.headline}
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-700 dark:text-zinc-400 mb-10 md:mb-14 font-medium max-w-2xl leading-relaxed theme-animate">
            {content.subheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 md:gap-5">
            <a 
              href="#book" 
              className="bg-teal-600 text-white px-10 py-5 rounded-[1.25rem] font-black text-lg shadow-[0_20px_40px_-10px_rgba(13,148,136,0.4)] hover:bg-teal-500 hover:-translate-y-1 transition-all text-center active:scale-95"
            >
              {content.cta}
            </a>
            <a 
              href="#services" 
              className="glass px-10 py-5 rounded-[1.25rem] font-black text-lg text-slate-950 dark:text-white hover:bg-white/90 dark:hover:bg-zinc-800 transition-all text-center active:scale-95 shadow-xl"
            >
              {content.ctaSecondary}
            </a>
          </div>

          <div className="mt-16 md:mt-24 flex flex-wrap items-center gap-6 md:gap-10">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white dark:border-[#050505] overflow-hidden shadow-2xl hover:scale-110 hover:z-10 transition-transform theme-animate">
                  <img src={`https://i.pravatar.cc/150?u=${i+25}`} className="w-full h-full object-cover" alt="Patient" />
                </div>
              ))}
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white dark:border-[#050505] bg-teal-500 flex items-center justify-center text-white text-xs md:text-sm font-black shadow-2xl theme-animate">
                +1k
              </div>
            </div>
            <div className="space-y-1">
               <div className="flex items-center gap-1.5 text-yellow-500">
                 {[1,2,3,4,5].map(s => <span key={s} className="text-sm md:text-lg">★</span>)}
                 <span className="ml-2 text-slate-950 dark:text-white font-black text-xl md:text-2xl">4.9/5</span>
               </div>
               <div className="text-sm md:text-lg font-bold text-slate-600 dark:text-zinc-500 theme-animate">
                 {content.ratingText}
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
