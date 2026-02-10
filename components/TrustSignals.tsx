
import React from 'react';

interface TrustSignalsProps {
  content: {
    experience: string;
    experienceText: string;
    patients: string;
    patientsText: string;
    tech: string;
    techText: string;
  };
}

const TrustSignals: React.FC<TrustSignalsProps> = ({ content }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { icon: '📅', value: content.experience, text: content.experienceText },
          { icon: '😊', value: content.patients, text: content.patientsText },
          { icon: '🔬', value: content.tech, text: content.techText },
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center p-2">
            <div className="text-2xl md:text-3xl mb-3 bg-white dark:bg-zinc-900 w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center shadow-sm border dark:border-zinc-800">
              {item.icon}
            </div>
            <div className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-0.5">{item.value}</div>
            <div className="text-xs md:text-sm text-slate-500 dark:text-zinc-400 font-medium">{item.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSignals;
