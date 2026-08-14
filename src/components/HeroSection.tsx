import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Star, Sparkles, Image as ImageIcon } from 'lucide-react';

interface HeroSectionProps {
  onOpenHireMe: () => void;
  onOpenTools: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenHireMe, onOpenTools, onNavigate }) => {
  // Photos provided by user
  const heroPhotos = [
    {
      id: 'cutout-1',
      title: 'Studio Cutout',
      url: 'https://i.ibb.co/Zph60Qpf/51397585-7fed-4ee8-a5dd-98ace5bde355-removalai-preview.png',
      isCutout: true,
    },
    {
      id: 'edit-4k',
      title: '4K Portrait Edit',
      url: 'https://i.ibb.co/svQH7d55/KASHIF-EDIT-1000293147-4k.png',
      isCutout: false,
    },
    {
      id: 'picsart-1',
      title: 'Creative Edit 1',
      url: 'https://i.ibb.co/4w8d6mMs/Picsart-26-04-15-19-29-14-862.jpg',
      isCutout: false,
    },
    {
      id: 'picsart-2',
      title: 'Creative Edit 2',
      url: 'https://i.ibb.co/DDqqPcf2/Picsart-26-04-15-19-02-56-861.jpg',
      isCutout: false,
    },
  ];

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const currentPhoto = heroPhotos[activePhotoIdx];

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-white text-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Top Floating Speech Bubble "Hello!" */}
        <div className="flex flex-col items-center justify-center mb-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            {/* Doodle lines above bubble */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1">
              <span className="w-1 h-2.5 bg-neutral-800 rounded-full rotate-[-20deg] block" />
              <span className="w-1 h-3.5 bg-neutral-800 rounded-full block -translate-y-0.5" />
              <span className="w-1 h-2.5 bg-neutral-800 rounded-full rotate-[20deg] block" />
            </div>

            {/* Speech bubble */}
            <div className="bg-white border-2 border-neutral-900 rounded-full px-5 py-1 text-xs sm:text-sm font-outfit font-bold shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center">
              <span>Hello!</span>
            </div>
            {/* Bubble tail point */}
            <div className="w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-neutral-900 transform rotate-45 mx-auto -mt-1 shadow-sm" />
          </motion.div>
        </div>

        {/* Main Hero Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-outfit tracking-tight text-neutral-900 leading-[1.1]"
          >
            I&apos;m <span className="text-[#FF532A]">Kashif</span>,
            <br />
            <span className="text-neutral-900">Developer & Web Designer</span>
          </motion.h1>
        </div>

        {/* Center Stage: Arch Backdrop + Portrait + Floating Testimonial & Ratings */}
        <div className="relative max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[440px] sm:min-h-[520px]">
          
          {/* FLOATING LEFT TESTIMONIAL BUBBLE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute left-0 sm:left-4 lg:left-8 top-10 sm:top-16 z-20 max-w-[210px] sm:max-w-[250px] hidden sm:block"
          >
            <div className="relative bg-white/90 backdrop-blur-sm p-4 sm:p-5 rounded-2xl shadow-xl border border-neutral-200/80">
              <span className="text-3xl text-neutral-900 font-serif leading-none block mb-1">“</span>
              <p className="text-xs sm:text-sm text-neutral-700 font-outfit leading-snug font-medium mb-4">
                Kashif&apos;s exceptional web design & software engineering ensured our website&apos;s success. Highly recommended!
              </p>
              <div className="pt-2 border-t border-neutral-100">
                <span className="text-lg sm:text-xl font-bold font-outfit text-neutral-900 block leading-tight">
                  450+
                </span>
                <span className="text-[11px] text-neutral-500 font-outfit font-medium">
                  Client Served Worldwide
                </span>
              </div>
            </div>
          </motion.div>

          {/* FLOATING RIGHT RATINGS & EXPERIENCE BOX */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute right-0 sm:right-4 lg:right-8 top-10 sm:top-16 z-20 hidden sm:block"
          >
            <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-5 rounded-2xl shadow-xl border border-neutral-200/80 text-right">
              {/* 5 Stars */}
              <div className="flex items-center justify-end gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FF532A] text-[#FF532A]" />
                ))}
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-outfit text-neutral-900 leading-tight">
                6+ Years
              </div>
              <div className="text-xs sm:text-sm font-outfit font-bold text-neutral-600 tracking-wide uppercase">
                Experience
              </div>
              <div className="w-16 h-0.5 bg-[#FF532A] ml-auto mt-1 rounded-full" />
            </div>
          </motion.div>

          {/* CENTER ORANGE ARCH + PORTRAIT PHOTO */}
          <div className="relative w-[290px] sm:w-[380px] md:w-[420px] aspect-[4/5] flex items-end justify-center">
            
            {/* Orange Arch Shape Background Matching Exact Reference */}
            <div className="absolute inset-x-3 bottom-0 top-10 bg-gradient-to-b from-[#FF532A] to-[#FF4500] rounded-t-full shadow-2xl z-0 overflow-hidden">
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-radial from-white/20 via-transparent to-black/10" />
            </div>

            {/* Cutout / Selected Photo Layer */}
            <motion.div 
              key={currentPhoto.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 w-full h-full flex items-end justify-center"
            >
              <img
                src={currentPhoto.url}
                alt="Kashif Panhwer - Full-Stack Developer & Web Designer"
                className={`w-full h-full drop-shadow-2xl ${
                  currentPhoto.isCutout
                    ? 'object-contain object-bottom max-h-[105%]'
                    : 'object-cover object-top rounded-t-full h-[95%]'
                }`}
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* FLOATING ACTION PILL BUTTONS (PORTFOLIO, DEDICATED TOOLS BUTTON & HIRE ME) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-7 z-30 flex items-center gap-1.5 sm:gap-2 bg-neutral-900/95 backdrop-blur-md p-1.5 sm:p-2 rounded-full border border-white/20 shadow-2xl"
            >
              {/* Portfolio Button */}
              <button
                onClick={() => onNavigate('portfolio')}
                className="bg-[#FF532A] hover:bg-[#e0431b] text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-outfit font-bold flex items-center gap-1 transition-all shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {/* DEDICATED TOOLS BUTTON */}
              <button
                onClick={onOpenTools}
                className="bg-neutral-800 hover:bg-neutral-700 text-amber-300 hover:text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-outfit font-bold flex items-center gap-1.5 transition-all border border-neutral-700 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Tools</span>
              </button>

              {/* Hire Me Button */}
              <button
                onClick={onOpenHireMe}
                className="bg-white hover:bg-neutral-100 text-neutral-900 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-outfit font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                Hire Me
              </button>
            </motion.div>

            {/* Hand-drawn curved arrow pointing to Portfolio */}
            <div className="absolute -left-16 sm:-left-20 bottom-0 hidden md:flex items-center gap-1 pointer-events-none select-none">
              <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="text-neutral-900">
                <path d="M50 35C30 35 15 25 10 10M10 10L18 12M10 10L12 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

          </div>

          {/* Mobile Ratings and Testimonial Cards (Visible on Small Screens) */}
          <div className="grid grid-cols-2 gap-3 w-full mt-10 sm:hidden">
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-3.5 text-center">
              <div className="flex items-center justify-center gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FF532A] text-[#FF532A]" />
                ))}
              </div>
              <div className="text-lg font-bold font-outfit text-neutral-900">6+ Years</div>
              <div className="text-[10px] text-neutral-500 font-outfit">Experience</div>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-3.5 text-center">
              <div className="text-lg font-bold font-outfit text-neutral-900">450+</div>
              <div className="text-[10px] text-neutral-500 font-outfit leading-tight">Clients Served Worldwide</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
