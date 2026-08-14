import React from 'react';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  const interests = [
    'Technology Innovation',
    'Content Creation',
    'AI Tools & Development',
    'Creative Design',
    'Digital Growth',
  ];

  return (
    <section id="about" className="py-16 px-4 max-w-7xl mx-auto w-full">
      {/* Dark sleek card matching the reference image theme */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7 }}
        className="bg-[#0c0c0c] border border-neutral-800/90 rounded-3xl p-6 sm:p-14 text-white shadow-2xl relative overflow-hidden"
      >
        
        {/* Glow ambient background */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none animate-glow" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-10 relative z-10 max-w-4xl mx-auto">
          
          {/* ABOUT ME SECTION */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-[3px] bg-red-600 shrink-0 rounded-full" />
              <h2 className="font-['Bebas_Neue'] text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white uppercase font-normal">
                ABOUT ME
              </h2>
            </div>

            <div className="space-y-5 text-neutral-300 text-base sm:text-lg font-sansbody leading-relaxed">
              <p>
                I am <strong>Mr Kashif (Kashif Panhwer)</strong>, a passionate and motivated full-stack web developer, software engineer, and creative digital creator based in Mirpurkhas, Sindh, Pakistan. I specialize in modern frontend technologies, React.js, custom web applications, and state-of-the-art AI tools.
              </p>
              <p>
                As the leading web developer in Sindh (Kashif Tech), my mission is to craft ultra-fast, responsive web platforms and intuitive digital tools that deliver real visual elegance and practical value for businesses and individuals worldwide.
              </p>
            </div>

            {/* INTERESTS SECTION */}
            <div className="pt-6 border-t border-neutral-800/80 space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 block">
                Core Passions & Focus Areas
              </span>
              <div className="flex flex-wrap gap-2.5">
                {interests.map((interest, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-neutral-900/90 hover:bg-neutral-800 text-neutral-200 text-xs sm:text-sm font-medium px-4 py-2 rounded-full border border-neutral-700/80 transition-all duration-200 hover:border-red-500/60 hover:text-white shadow-xs flex items-center gap-2 cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                    <span>{interest}</span>
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Internal Navigation Links for SEO */}
            <div className="pt-6 flex flex-wrap items-center gap-4 text-xs font-medium font-sansbody">
              <a 
                href="#skills" 
                title="Explore Mr Kashif Technical Skills & Stack"
                className="text-red-400 hover:text-red-300 underline underline-offset-4 flex items-center gap-1 transition-colors"
              >
                <span>⚡ Explore Mr Kashif Technical Skills & Stack</span>
              </a>
              <span className="text-neutral-600">•</span>
              <a 
                href="#gallery" 
                title="View Mr Kashif Visual Photo Gallery"
                className="text-neutral-400 hover:text-white underline underline-offset-4 flex items-center gap-1 transition-colors"
              >
                <span>🖼️ View Visual Photo Gallery</span>
              </a>
              <span className="text-neutral-600">•</span>
              <a 
                href="#contact" 
                title="Get in Touch with Mr Kashif"
                className="text-neutral-400 hover:text-white underline underline-offset-4 flex items-center gap-1 transition-colors"
              >
                <span>📩 Get in Touch</span>
              </a>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};
