import React from 'react';

interface DoctorProfileProps {
  content: {
    title: string;
    name: string;
    qual: string;
    bio: string;
    expertiseLabel: string;
    expertiseValue: string;
    recognitionLabel: string;
    recognitionValue: string;
    btn: string;
  };
}

const DoctorProfile: React.FC<DoctorProfileProps> = ({ content }) => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Image Section */}
        <div className="w-full lg:w-1/2 relative group">
          <div className="absolute -inset-4 bg-teal-500/10 dark:bg-accent-dark/10 rounded-[3rem] blur-2xl group-hover:bg-teal-500/20 dark:group-hover:bg-accent-dark/20 transition-all duration-1000"></div>
          
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-slate-200 dark:bg-zinc-800 aspect-[4/5] md:aspect-[3/4] lg:aspect-square group/img">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f1e598de?auto=format&fit=crop&q=80&w=1200" 
              alt={content.name}
              className="w-full h-full object-cover grayscale-[20%] group-hover/img:grayscale-0 transition-all duration-1000 group-hover/img:scale-110"
            />

            {/* Cinematic Overlay Reveal */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover/img:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 md:p-12 backdrop-blur-[2px]">
              <div className="text-2xl md:text-4xl font-black text-white mb-2 transform translate-y-8 group-hover/img:translate-y-0 transition-transform duration-700 delay-100">
                Dr. Priyam Dentals
              </div>
              <div className="text-teal-400 dark:text-accent-purpleLight font-bold text-sm md:text-lg transform translate-y-8 group-hover/img:translate-y-0 transition-transform duration-700 delay-200">
                {content.qual}
              </div>
            </div>
            
            {/* Floating Random Asset on Hover */}
            <div className="absolute top-6 right-6 w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl transform scale-50 opacity-0 group-hover/img:scale-100 group-hover/img:opacity-100 transition-all duration-1000 delay-300 group-hover/img:rotate-12">
               <img 
                src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=400" 
                alt="Tech Asset" 
                className="w-full h-full object-cover"
               />
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <h4 className="text-teal-600 dark:text-accent-purpleLight font-black tracking-[0.2em] uppercase text-xs md:text-sm">
              {content.title}
            </h4>
            <h2 className="text-4xl md:text-6xl font-black text-slate-950 dark:text-white leading-tight">
              {content.name}
            </h2>
            <p className="text-lg md:text-xl font-bold text-slate-700 dark:text-zinc-300">
              {content.qual}
            </p>
          </div>

          <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xl">
            {content.bio}
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 theme-animate">
              <div className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-zinc-500 font-black mb-1">{content.expertiseLabel}</div>
              <div className="text-base md:text-lg font-bold text-slate-900 dark:text-white">{content.expertiseValue}</div>
            </div>
            <div className="p-5 rounded-2xl bg-teal-500/5 dark:bg-accent-dark/10 border border-teal-500/10 dark:border-accent-dark/20 theme-animate">
              <div className="text-[10px] uppercase tracking-widest text-teal-600 dark:text-accent-purpleLight font-black mb-1">Clinic Days</div>
              <div className="text-base md:text-lg font-bold text-slate-900 dark:text-white">Mon - Sat</div>
            </div>
          </div>

          <div className="pt-4">
            <button className="group relative px-8 py-4 bg-slate-950 dark:bg-accent-dark text-white font-black rounded-2xl overflow-hidden transition-all active:scale-95 shadow-xl">
              <span className="relative z-10">{content.btn}</span>
              <div className="absolute inset-0 bg-teal-600 dark:bg-accent-purpleLight translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;