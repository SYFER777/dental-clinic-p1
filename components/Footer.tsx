
import React from 'react';

interface FooterProps {
  content: {
    address: string;
    hours: string;
    rights: string;
    quickLinks: string;
    contactUs: string;
    location: string;
  };
}

const Footer: React.FC<FooterProps> = ({ content }) => {
  return (
    <footer className="bg-black text-slate-400 py-10 md:py-14 px-6 border-t border-zinc-900 pb-28 md:pb-14">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-14">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-xl md:text-2xl mb-5">
              <div className="w-6 h-6 md:w-8 md:h-8 bg-teal-500 rounded-full flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
              </div>
              Priyam Dentals
            </div>
            <p className="mb-5 leading-relaxed dark:text-zinc-400 max-w-sm text-xs md:text-sm">
              Excellence in dental care with a human touch. Dedicated to creating healthy smiles in South Delhi for over 15 years.
            </p>
            <div className="flex gap-3">
              {['FB', 'IG', 'TW'].map(social => (
                <div key={social} className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-zinc-900 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all cursor-pointer border border-zinc-800 text-[10px] md:text-xs">
                  {social}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">{content.quickLinks}</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><a href="#services" className="hover:text-teal-400 transition-colors text-[11px] md:text-sm">Our Services</a></li>
              <li><a href="#showcase" className="hover:text-teal-400 transition-colors text-[11px] md:text-sm">Clinic Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-teal-400 transition-colors text-[11px] md:text-sm">Patient Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">{content.contactUs}</h4>
            <ul className="space-y-2 md:space-y-3">
              <li className="flex gap-2.5 text-[11px] md:text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-teal-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {content.address}
              </li>
              <li className="flex gap-2.5 text-[11px] md:text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-teal-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {content.hours}
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-white font-bold mb-4 text-sm md:text-base">{content.location}</h4>
            <div className="rounded-2xl overflow-hidden h-28 bg-zinc-900 relative border border-zinc-800">
               <div className="absolute inset-0 flex items-center justify-center text-[10px] opacity-50">
                 [Map View]
               </div>
               <img src="https://picsum.photos/id/122/600/300" className="w-full h-full object-cover opacity-20" alt="Map" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-5 text-[10px] md:text-xs text-center md:text-left">
          <div>{content.rights}</div>
          <div className="flex gap-5 md:gap-6 font-medium">
            <a href="#" className="hover:text-teal-400">Privacy Policy</a>
            <a href="#" className="hover:text-teal-400">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;