import React from 'react';
import { ArrowRight, Sparkles, MessageSquare, MapPin, CheckCircle2, Wrench } from 'lucide-react';
import { TikTokIcon, InstagramIcon, WhatsAppIcon } from './SocialLinks';
import { motion } from 'motion/react';

const KASHIF_USER_IMAGE_URL = 'https://i.ibb.co/Zph60Qpf/51397585-7fed-4ee8-a5dd-98ace5bde355-removalai-preview.png';

interface HeroProps {
  onOpenGetStarted: () => void;
  onOpenTools: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenGetStarted, onOpenTools }) => {
  return (
    <section id="hero" className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 overflow-hidden min-h-[95vh] flex flex-col justify-between items-center bg-[#e5e8ef]">
      
      {/* Top Attributes Header Row */}
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-4 z-10 pt-2">
        
        {/* Top Left Square Bulleted Attributes (Glass Card on Desktop) */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:bg-white/70 md:backdrop-blur-md md:p-5 md:rounded-2xl md:border md:border-white/90 md:shadow-sm"
        >
          <ul className="space-y-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-900 font-sansbody">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neutral-900 shrink-0" />
              <span>FULL STACK WEB DEVELOPER</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neutral-900 shrink-0" />
              <span>REACT.JS & TAILWIND EXPERT</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neutral-900 shrink-0" />
              <span>TECH & APP CREATOR</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-neutral-900 shrink-0" />
              <span>UI/UX DESIGN ENTHUSIAST</span>
            </li>
          </ul>
        </motion.div>

        {/* Top Right Desktop Info Tag */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-start md:items-end text-left md:text-right md:bg-white/70 md:backdrop-blur-md md:p-5 md:rounded-2xl md:border md:border-white/90 md:shadow-sm"
        >
          <span className="text-xs sm:text-sm font-black tracking-[0.2em] text-neutral-900 uppercase font-sansbody block">
            KASHIF PANHWER
          </span>
          <span className="text-[11px] font-mono font-medium text-neutral-600 mt-0.5 block">
            Software & Web Engineer
          </span>
        </motion.div>

      </div>

      {/* Main Center Visual Composition */}
      <div 
        itemScope 
        itemType="https://schema.org/Person" 
        className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center my-2 sm:my-6"
      >
        <meta itemProp="name" content="Mr Kashif (Kashif Panhwer)" />
        <meta itemProp="jobTitle" content="Full Stack Web Developer & Tech Creator" />
        <meta itemProp="address" content="Mirpurkhas, Sindh, Pakistan" />
        
        {/* Layer 1: Giant White Backdrop Title "MR KASHIF" */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="w-full relative text-center select-none z-0"
        >
          <div className="relative inline-block w-full">
            <h1 className="font-['Bebas_Neue'] text-[20vw] sm:text-[16vw] md:text-[13vw] lg:text-[11rem] xl:text-[13rem] leading-[0.85] text-white tracking-widest font-normal uppercase text-center drop-shadow-sm opacity-95">
              MR KASHIF
            </h1>
          </div>
        </motion.div>

        {/* Layer 2: Center Person Cutout Overlapping "MR KASHIF" */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative -mt-[20vw] sm:-mt-[16vw] md:-mt-[13vw] lg:-mt-[11rem] xl:-mt-[13rem] flex justify-center items-center z-10 pointer-events-none w-full"
        >
          <div className="relative w-[98vw] max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
            <motion.img
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              src={KASHIF_USER_IMAGE_URL}
              alt="Mr Kashif Panhwer - Best Full Stack Web Developer & Tech Creator in Sindh & Mirpurkhas"
              itemProp="image"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain drop-shadow-2xl scale-120 sm:scale-115 md:scale-110 lg:scale-105 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Layer 3: Overlay Capsule Badge & Cursive "Visuals" */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative z-20 flex flex-col items-center justify-center -mt-12 sm:-mt-16 md:-mt-20 lg:-mt-24 w-full text-center pointer-events-auto"
        >
          {/* White Capsule Badge */}
          <div className="text-[11px] sm:text-xs font-bold tracking-[0.25em] text-neutral-900 uppercase font-sansbody bg-white/95 backdrop-blur-md px-6 py-2 rounded-full border border-white shadow-md">
            PORTFOLIO / CREATIVE SHOWCASE
          </div>

          {/* Cursive Text "Visuals" Overlapping */}
          <span className="font-['Great_Vibes'] text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] text-neutral-900 tracking-wide font-normal select-none -mt-4 sm:-mt-8 md:-mt-12 drop-shadow-md">
            Visuals
          </span>
        </motion.div>

      </div>

      {/* Social Buttons & Contact Buttons Row */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="w-full max-w-3xl mx-auto flex flex-col items-center gap-3 z-20 pt-2 pb-6"
      >
        {/* Social Pills & Quick Contact Bar (Responsive Grid for Laptop) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="https://www.tiktok.com/@kashifcrypt"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black hover:bg-neutral-900 text-white text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-colors cursor-pointer min-h-[38px]"
          >
            <TikTokIcon className="w-4 h-4 text-cyan-400" />
            <span>TikTok</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            href="https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#9c27b0] hover:bg-[#8e24aa] text-white text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-colors cursor-pointer min-h-[38px]"
          >
            <InstagramIcon className="w-4 h-4 text-white" />
            <span>Instagram</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            href="https://wa.me/923162563671"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2e7d32] hover:bg-[#1b5e20] text-white text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-colors cursor-pointer min-h-[38px]"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>WhatsApp</span>
          </motion.a>

          {/* WhatsApp Direct Chat Pill */}
          <motion.a
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            href="https://wa.me/923162563671"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1c1c1e] hover:bg-black text-white text-xs sm:text-sm font-semibold py-2.5 px-5 rounded-full flex items-center gap-2 shadow-lg transition-colors cursor-pointer min-h-[38px]"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Chat: +92 316 2563671</span>
          </motion.a>

          {/* Explore Live Work Pill */}
          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenTools}
            className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs sm:text-sm font-bold py-2.5 px-6 rounded-full flex items-center gap-2 shadow-lg shadow-rose-600/20 transition-all cursor-pointer min-h-[38px]"
          >
            <Wrench className="w-4 h-4 text-rose-200 animate-pulse" />
            <span>⚡ OPEN TOOLS PORTAL</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenTools}
            className="bg-white hover:bg-neutral-100 text-neutral-900 text-xs sm:text-sm font-semibold py-2.5 px-5 rounded-full flex items-center gap-2 shadow-sm border border-neutral-200 transition-colors cursor-pointer min-h-[38px]"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4 text-red-600" />
          </motion.button>
        </div>

      </motion.div>

    </section>
  );
};
