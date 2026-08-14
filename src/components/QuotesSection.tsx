import React, { useState } from 'react';
import { Quote, Sparkles, ChevronLeft, ChevronRight, Copy, Check, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MotivationQuote {
  text: string;
  author: string;
  role: string;
  category: string;
}

export const QuotesSection: React.FC = () => {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const quotes: MotivationQuote[] = [
    {
      text: "Code is like humor. When you have to explain it, it’s bad.",
      author: "Cory House",
      role: "Software Architect & Speaker",
      category: "Code Quality"
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "John Johnson",
      role: "Software Engineer",
      category: "Problem Solving"
    },
    {
      text: "Simplicity is the soul of efficiency.",
      author: "Austin Freeman",
      role: "Pioneer Developer",
      category: "Efficiency"
    },
    {
      text: "The best way to predict the future is to invent it.",
      author: "Alan Kay",
      role: "Computer Scientist",
      category: "Innovation"
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "Martin Fowler",
      role: "Software Development Author",
      category: "Clean Code"
    }
  ];

  const currentQuote = quotes[activeQuoteIndex];

  const handleNext = () => {
    setActiveQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const handlePrev = () => {
    setActiveQuoteIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(`"${currentQuote.text}" — ${currentQuote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="motivation" className="py-16 px-4 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#0f0f0f] border border-neutral-800 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden"
      >
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none animate-glow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-neutral-800/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left Side: Section Intro */}
          <div className="flex flex-col items-start max-w-md">
            <div className="inline-flex items-center gap-2 bg-red-900/40 border border-red-700/60 text-red-400 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Daily Inspiration</span>
            </div>
            <h2 className="font-serifheading text-3xl sm:text-4xl font-normal tracking-tight text-white">
              Developer Motivation & Mindset
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed font-sansbody">
              Words that inspire Kashif Panhwer to craft clean, effective, and meaningful web software every single day.
            </p>

            {/* Quick Indicator Pills */}
            <div className="flex items-center gap-2 mt-6">
              {quotes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveQuoteIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeQuoteIndex ? 'w-8 bg-red-600' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
                  }`}
                  aria-label={`Go to quote ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Active Interactive Quote Box */}
          <div className="w-full md:w-1/2 bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative min-h-[220px]">
            <Quote className="w-10 h-10 text-red-600/40 mb-3" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuoteIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-base sm:text-lg font-serifheading italic text-neutral-100 leading-relaxed">
                  "{currentQuote.text}"
                </p>

                <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-white">{currentQuote.author}</h4>
                    <p className="text-xs text-neutral-400">{currentQuote.role}</p>
                  </div>

                  {/* Action Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyQuote}
                      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 p-2 rounded-xl transition-all border border-neutral-700 cursor-pointer active:scale-95"
                      title="Copy Quote"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={handlePrev}
                      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 p-2 rounded-xl transition-all border border-neutral-700 cursor-pointer active:scale-95"
                      title="Previous Quote"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 p-2 rounded-xl transition-all border border-neutral-700 cursor-pointer active:scale-95"
                      title="Next Quote"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

