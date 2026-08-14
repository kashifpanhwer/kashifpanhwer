import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface WhyHireMeSectionProps {
  onOpenHireMe: () => void;
  onOpenTools?: () => void;
}

export const WhyHireMeSection: React.FC<WhyHireMeSectionProps> = ({ onOpenHireMe, onOpenTools }) => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#F8F7F4] text-neutral-900 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Orange Circle + Kashif's Photo Pointing + Doodles */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex items-center justify-center"
          >
            {/* Playful Doodles around top-right of the circle (Matching Reference) */}
            <div className="absolute top-2 right-6 sm:right-16 z-20 flex flex-col items-center gap-1 pointer-events-none select-none">
              <div className="flex gap-1.5 rotate-12">
                <span className="w-1 h-3 bg-neutral-900 rounded-full block" />
                <span className="w-1 h-4 bg-neutral-900 rounded-full block -translate-y-1" />
                <span className="w-1 h-3 bg-neutral-900 rounded-full block" />
              </div>
              <div className="flex gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 block" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 block" />
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 block" />
              </div>
            </div>

            {/* Large Orange Circle Backdrop */}
            <div className="relative w-[280px] sm:w-[360px] md:w-[400px] aspect-square rounded-full bg-[#FF532A] shadow-2xl flex items-end justify-center overflow-hidden">
              {/* Subtle inner radial gradient */}
              <div className="absolute inset-0 bg-radial from-white/20 via-transparent to-black/10 rounded-full pointer-events-none" />
              
              {/* Kashif Photo (4K Studio Edit) */}
              <img
                src="https://i.ibb.co/svQH7d55/KASHIF-EDIT-1000293147-4k.png"
                alt="Why Hire Kashif Panhwer"
                className="w-full h-full object-cover object-top scale-105 transform translate-y-3 drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Column: Heading, Paragraph, Stats & Hire Me / Tools Buttons */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight text-neutral-900 leading-[1.15]">
              Why You <span className="text-[#FF532A]">Hire Me</span> for Your Next Projects?
            </h2>

            <p className="text-neutral-600 font-outfit text-sm sm:text-base leading-relaxed max-w-lg">
              We bridge the gap between creative visual artistry and robust, high-performance web architecture. Every interface is built with obsessive attention to user experience, speed, and modern conversion principles.
            </p>

            {/* Stats Row Matching Reference (600+ Project Completed, 50+ Industry Covered) */}
            <div className="grid grid-cols-2 gap-6 sm:gap-10 pt-2 pb-4">
              <div className="space-y-1">
                <div className="text-3xl sm:text-5xl font-extrabold font-outfit text-neutral-900 tracking-tight">
                  600+
                </div>
                <div className="text-xs sm:text-sm font-outfit font-semibold text-neutral-600">
                  Project Completed
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-3xl sm:text-5xl font-extrabold font-outfit text-neutral-900 tracking-tight">
                  50+
                </div>
                <div className="text-xs sm:text-sm font-outfit font-semibold text-neutral-600">
                  Industry Covered
                </div>
              </div>
            </div>

            {/* Action Buttons (Hire Me + Explore Tools) */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenHireMe}
                className="group inline-flex items-center gap-2 border-2 border-neutral-900 hover:border-[#FF532A] hover:bg-[#FF532A] hover:text-white text-neutral-900 font-outfit font-bold text-sm sm:text-base px-7 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-lg cursor-pointer"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {onOpenTools && (
                <button
                  onClick={onOpenTools}
                  className="group inline-flex items-center gap-2 bg-neutral-900 hover:bg-[#FF532A] text-white font-outfit font-bold text-sm sm:text-base px-7 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Explore Tools</span>
                </button>
              )}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
