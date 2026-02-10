
import React from 'react';
import { Language } from '../types';

const TESTIMONIALS = {
  en: [
    { name: "Anita S.", age: "32", quote: "I used to be terrified of dentists. Dr. Kapoor's gentle approach changed everything. My root canal was completely painless!", stars: 5 },
    { name: "Rahul M.", age: "45", quote: "Excellent hygiene standards. The clinic is spotless and the staff is incredibly professional. Highly recommended for implants.", stars: 5 },
    { name: "Priya V.", age: "28", quote: "Invisible braces at Trust & Care were a game-changer for my confidence. Simple, transparent, and effective.", stars: 5 },
  ],
  hi: [
    { name: "अनीता एस.", age: "32", quote: "मुझे डेंटिस्ट से बहुत डर लगता था। डॉ. कपूर के व्यवहार ने सब कुछ बदल दिया। मेरा रूट कैनाल पूरी तरह दर्द रहित था!", stars: 5 },
    { name: "राहुल एम.", age: "45", quote: "स्वच्छता के बेहतरीन मानक। क्लिनिक बिल्कुल साफ है और स्टाफ बहुत ही पेशेवर है। इंप्लांट के लिए इसकी अत्यधिक अनुशंसा की जाती है।", stars: 5 },
    { name: "प्रिया वी.", age: "28", quote: "ट्रस्ट एंड केयर में अदृश्य ब्रेसिज़ ने मेरे आत्मविश्वास को बढ़ा दिया। सरल, पारदर्शी और प्रभावी।", stars: 5 },
  ]
};

const Testimonials: React.FC<{ lang: Language }> = ({ lang }) => {
  const reviews = TESTIMONIALS[lang];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-2xl md:text-4xl font-bold text-slate-800 dark:text-white mb-3">
          {lang === 'en' ? 'Stories of Confident Smiles' : 'भरोसेमंद मुस्कुराहटों की कहानियाँ'}
        </h2>
        <p className="text-base md:text-lg text-slate-500 dark:text-zinc-400 font-medium">
          {lang === 'en' ? 'Real experiences from our patients' : 'हमारे रोगियों के वास्तविक अनुभव'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-zinc-800">
            <div className="flex text-yellow-400 mb-4 md:mb-5">
              {[...Array(review.stars)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-slate-600 dark:text-zinc-300 text-sm md:text-base leading-relaxed mb-6 md:mb-8 italic">
              "{review.quote}"
            </p>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center font-bold text-teal-600 text-sm md:text-base">
                {review.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-slate-800 dark:text-white text-sm md:text-base">{review.name}</div>
                <div className="text-[10px] md:text-xs text-slate-500 dark:text-zinc-500">{review.age} {lang === 'en' ? 'Years' : 'साल'}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
