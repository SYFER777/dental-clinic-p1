import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Language, Theme } from '../types';

interface SmileAssistantProps {
  lang: Language;
  theme: Theme;
}

const SmileAssistant: React.FC<SmileAssistantProps> = ({ lang, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are a gentle, reassuring dental assistant for "Priyam Dentals". 
          Language: ${lang === 'en' ? 'English' : 'Hindi'}. 
          Goal: Reduce patient anxiety. Explain procedures simply and emphasize pain-free technologies (lasers, anesthesia). 
          Tone: Compassionate, human, professional. 
          If asked about booking, direct them to our website buttons or suggest calling +91 98765 43210. 
          Keep responses concise (max 3 sentences).`,
          temperature: 0.7,
        },
      });

      const aiText = response.text || (lang === 'en' ? "I'm here to help. Would you like to consult our specialist?" : "मैं यहाँ आपकी मदद के लिए हूँ। क्या आप हमारे विशेषज्ञ से परामर्श करना चाहेंगे?");
      setMessages(prev => [...prev, { role: 'assistant', text: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', text: lang === 'en' ? "Sorry, I'm having trouble connecting. Please call us!" : "क्षमा करें, मैं कनेक्ट नहीं हो पा रहा हूँ। कृपया हमें कॉल करें!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 md:bottom-10 md:right-10 z-[60]">
      {isOpen && (
        <div className={`w-[85vw] md:w-80 h-[450px] mb-4 glass border border-white/20 dark:border-zinc-800 shadow-2xl rounded-3xl overflow-hidden flex flex-col transition-all transform scale-100 origin-bottom-right theme-animate`}>
          {/* Header */}
          <div className="p-3 bg-teal-600 dark:bg-accent-dark text-white flex justify-between items-center transition-colors duration-1000">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm">🦷</div>
              <div>
                <div className="font-bold text-xs md:text-sm">{lang === 'en' ? 'Priyam Assistant' : 'प्रियम सहायक'}</div>
                <div className="text-[10px] text-teal-100 dark:text-zinc-300 flex items-center gap-1">
                  <span className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></span>
                  {lang === 'en' ? 'Online' : 'ऑनलाइन'}
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3 bg-transparent">
            {messages.length === 0 && (
              <div className="text-center py-6">
                <div className="text-2xl mb-3">👋</div>
                <p className="text-[11px] md:text-xs text-slate-500 dark:text-zinc-400 px-3 font-medium">
                  {lang === 'en' ? 'Hello! Welcome to Priyam Dentals. Have questions about a procedure? I’m here to calm your fears.' : 'नमस्ते! प्रियम डेंटल में स्वागत है। क्या आपके पास किसी प्रक्रिया के बारे में प्रश्न हैं? मैं आपकी शंकाओं को दूर करने के लिए यहाँ हूँ।'}
                </p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3 py-1.5 rounded-xl text-[11px] md:text-xs font-medium ${
                  msg.role === 'user' 
                  ? 'bg-teal-600 dark:bg-accent-dark text-white rounded-tr-none shadow-md' 
                  : 'bg-slate-100 dark:bg-zinc-900 text-slate-800 dark:text-zinc-200 rounded-tl-none border dark:border-zinc-800'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-zinc-900 px-3 py-2 rounded-xl rounded-tl-none flex gap-0.5 border dark:border-zinc-800">
                  <div className="w-1 h-1 bg-slate-400 dark:bg-accent-purpleLight rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-slate-400 dark:bg-accent-purpleLight rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1 h-1 bg-slate-400 dark:bg-accent-purpleLight rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 bg-white dark:bg-black border-t dark:border-zinc-800 flex gap-1.5">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={lang === 'en' ? 'Ask me...' : 'पूछें...'}
              className="flex-1 bg-slate-100 dark:bg-zinc-900 px-3 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500 dark:focus:ring-accent-purpleLight text-[11px] md:text-xs text-slate-800 dark:text-white border dark:border-zinc-800 transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={isTyping}
              className="bg-teal-600 dark:bg-accent-dark text-white p-1.5 rounded-lg hover:bg-teal-700 dark:hover:bg-accent-purpleLight disabled:opacity-50 transition-all shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 md:w-14 md:h-14 bg-teal-600 dark:bg-accent-dark text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-7 md:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        ) : (
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-7 md:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 border-2 border-white dark:border-zinc-800 rounded-full"></span>
          </div>
        )}
      </button>
    </div>
  );
};

export default SmileAssistant;