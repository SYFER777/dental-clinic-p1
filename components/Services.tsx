
import React from 'react';

interface ServicesProps {
  content: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      cta: string;
    }>;
  };
}

const Services: React.FC<ServicesProps> = ({ content }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-black text-slate-950 dark:text-white mb-5 tracking-tight">
          {content.title}
        </h2>
        <p className="text-base md:text-xl text-slate-600 dark:text-zinc-400 font-medium max-w-3xl mx-auto">
          {content.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {content.items.map((service, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white dark:bg-zinc-900/50 p-6 md:p-10 rounded-[2rem] shadow-xl border border-slate-100 dark:border-zinc-800 hover:border-teal-500/50 hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
            
            <div className="w-12 h-12 md:w-16 md:h-16 bg-teal-50 dark:bg-teal-950/30 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mb-6 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6 shadow-sm">
              {idx === 0 ? '🦷' : idx === 1 ? '✨' : idx === 2 ? '👶' : idx === 3 ? '😁' : '🔩'}
            </div>
            
            <h3 className="text-xl md:text-2xl font-black text-slate-950 dark:text-white mb-4 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              {service.title}
            </h3>
            
            <p className="text-slate-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed mb-8 flex-grow font-medium">
              {service.description}
            </p>
            
            <button className="w-fit bg-slate-950 dark:bg-zinc-800 text-white px-6 py-2.5 rounded-xl font-black text-xs md:text-sm hover:bg-teal-600 transition-all active:scale-95 flex items-center gap-2">
              {service.cta}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform transition-transform group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
