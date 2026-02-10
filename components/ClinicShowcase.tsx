
import React from 'react';

interface ClinicShowcaseProps {
  content: {
    title: string;
    subtitle: string;
    hygiene: string;
    tech: string;
  };
}

const ClinicShowcase: React.FC<ClinicShowcaseProps> = ({ content }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-black text-slate-950 dark:text-white mb-4 tracking-tight">
            {content.title}
          </h2>
          <p className="text-base md:text-xl text-slate-600 dark:text-zinc-400 font-medium">
            {content.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 md:gap-4">
           <span className="flex items-center gap-2.5 bg-white dark:bg-zinc-900 px-4 py-2 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm font-black text-teal-600 dark:text-teal-400 text-xs md:text-base">
             <span className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-pulse"></span> {content.hygiene}
           </span>
           <span className="flex items-center gap-2.5 bg-white dark:bg-zinc-900 px-4 py-2 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm font-black text-teal-600 dark:text-teal-400 text-xs md:text-base">
             <span className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-pulse"></span> {content.tech}
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Large Main Feature */}
        <div className="sm:col-span-2 sm:row-span-2 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl relative aspect-[4/5] sm:aspect-square lg:aspect-auto h-full">
          <img 
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
            alt="Main Operatory" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
            <span className="text-white font-bold text-sm md:text-base">Modern Operatory</span>
          </div>
        </div>

        {/* Medium Feature */}
        <div className="sm:col-span-2 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl relative aspect-video sm:aspect-auto">
          <img 
            src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
            alt="Lounge and Reception" 
          />
        </div>

        {/* Small Features */}
        <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl relative aspect-square">
          <img 
            src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=800" 
            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
            alt="Clinical Equipment" 
          />
        </div>
        <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl relative aspect-square">
          <img 
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800" 
            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
            alt="Sterilization Zone" 
          />
        </div>
      </div>
    </div>
  );
};

export default ClinicShowcase;
