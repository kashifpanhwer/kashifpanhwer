import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      rating: '5.0',
      quote:
        'Kashif delivered our web application with pixel-perfect precision and lightning speed. His ability to translate complex design specs into responsive code is extraordinary!',
      author: 'Henry, Arthur',
      role: 'CEO, Food Express',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: 2,
      rating: '5.0',
      quote:
        'Working with Kashif was effortless. He built our entire SaaS UI/UX and full-stack backend with incredible reliability and flawless attention to micro-animations.',
      author: 'Joshua, Arthur',
      role: 'CTO, EV Charger Systems',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: 3,
      rating: '5.0',
      quote:
        'Top-notch developer from Sindh who sets the standard for web excellence! The tools and speed optimizations he implemented boosted our client conversion by 45%.',
      author: 'Sophia Miller',
      role: 'Product Lead, Nova Digital',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#111111] text-white overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading with Doodles Matching Reference */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 relative">
          {/* Top Doodle Sparkle Lines */}
          <div className="flex justify-center mb-1">
            <div className="flex items-center gap-1">
              <span className="w-0.5 h-3 bg-white/70 rotate-[-25deg]" />
              <span className="w-0.5 h-4 bg-[#FF532A]" />
              <span className="w-0.5 h-3 bg-white/70 rotate-[25deg]" />
            </div>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight leading-[1.15]"
          >
            Testimonials that
            <br />
            Speak to <span className="text-[#FF532A]">My Results</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-neutral-400 font-outfit text-xs sm:text-sm mt-3 max-w-md mx-auto leading-relaxed"
          >
            Trusted by global founders, tech startups, and creators worldwide.
          </motion.p>
        </div>

        {/* 2-Card Testimonials Grid Matching Reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto mb-10">
          {testimonials.slice(0, 2).map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-[#1C1C1C] border border-neutral-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-neutral-700 transition-colors"
            >
              {/* Star Rating Header */}
              <div>
                <div className="flex items-center gap-1.5 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FF532A] text-[#FF532A]" />
                    ))}
                  </div>
                  <span className="text-sm font-bold font-outfit text-white ml-1">{item.rating}</span>
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-neutral-300 font-outfit leading-relaxed mb-6">
                  {item.quote}
                </p>
              </div>

              {/* Author Info & Watermark Quote */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <h4 className="text-sm font-bold font-outfit text-white leading-tight">
                      {item.author}
                    </h4>
                    <p className="text-[11px] text-neutral-400 font-outfit">
                      {item.role}
                    </p>
                  </div>
                </div>

                <span className="text-4xl font-serif text-neutral-800 group-hover:text-neutral-700 transition-colors leading-none select-none">
                  “
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Carousel Arrows Matching Reference */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-[#FF532A] hover:bg-[#e0431b] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
