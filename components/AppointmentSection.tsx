import React from 'react';

interface AppointmentSectionProps {
  content: {
    title: string;
    subtitle: string;
    call: string;
    whatsapp: string;
    online: string;
    emergency: string;
  };
}

const AppointmentSection: React.FC<AppointmentSectionProps> = ({ content }) => {
  return (
    <div className="max-w-5xl mx-auto px-2">
      <div className="bg-teal-600 dark:bg-accent-dark rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 text-center text-white relative overflow-hidden shadow-2xl shadow-teal-500/20 dark:shadow-accent-dark/40 theme-animate">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-teal-500 dark:bg-accent-purpleLight rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32 opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-white dark:bg-black rounded-full -ml-24 -mb-24 md:-ml-32 md:-mb-32 opacity-10"></div>
        
        <div className="relative z-10">
          <h2 className="text-xl md:text-4xl font-black mb-4 md:mb-5">
            {content.title}
          </h2>
          <p className="text-base md:text-lg text-teal-100 dark:text-zinc-300 mb-8 md:mb-10 max-w-2xl mx-auto font-medium">
            {content.subtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <a 
              href="tel:+919876543210" 
              className="bg-white dark:bg-zinc-100 text-teal-600 dark:text-accent-dark px-5 py-3.5 md:px-6 md:py-4 rounded-2xl font-black text-sm md:text-base hover:bg-teal-50 dark:hover:bg-white transition-all flex flex-row md:flex-col items-center justify-center gap-2.5 md:gap-2 active:scale-95 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {content.call}
            </a>
            
            <a 
              href="https://wa.me/919876543210" 
              className="bg-emerald-500 text-white px-5 py-3.5 md:px-6 md:py-4 rounded-2xl font-black text-sm md:text-base hover:bg-emerald-600 transition-all flex flex-row md:flex-col items-center justify-center gap-2.5 md:gap-2 active:scale-95 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.63 1.438h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {content.whatsapp}
            </a>

            <button 
              className="bg-slate-900 dark:bg-black text-white px-5 py-3.5 md:px-6 md:py-4 rounded-2xl font-black text-sm md:text-base hover:bg-slate-800 dark:hover:bg-zinc-900 transition-all flex flex-row md:flex-col items-center justify-center gap-2.5 md:gap-2 active:scale-95 sm:col-span-2 md:col-span-1 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {content.online}
            </button>
          </div>

          <p className="mt-6 md:mt-10 text-teal-100/80 dark:text-zinc-400 font-black text-[10px] md:text-sm px-4">
            <span className="inline-block w-1.5 h-1.5 bg-red-400 rounded-full mr-1.5 animate-ping"></span>
            {content.emergency}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppointmentSection;