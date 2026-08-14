import React, { useState } from 'react';
import { Menu, X, Sparkles, Code2, FolderGit2, Quote, User, Share2, MessageSquare, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './SocialLinks';

interface HeaderProps {
  onOpenGetStarted: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      
      {/* DESKTOP / LAPTOP HEADER (md:flex) */}
      <div className="hidden md:flex pointer-events-auto bg-[#1c1c1e]/95 backdrop-blur-md text-white rounded-full border border-neutral-800/90 shadow-2xl px-8 py-3.5 items-center justify-between w-full max-w-5xl lg:max-w-6xl transition-all duration-300">
        {/* Brand */}
        <button 
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none group shrink-0"
        >
          <div className="w-7 h-7 rounded-full overflow-hidden bg-neutral-900 border border-white/20 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
            <img 
              src="https://i.ibb.co/wNJNftSz/file-000000002b408208bb76d1750b10204c.png" 
              alt="Kashif Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-serifheading text-lg lg:text-xl font-normal tracking-[0.25em] text-white uppercase group-hover:text-rose-400 transition-colors">
            KASHIF VISUALS
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="flex items-center gap-1 lg:gap-2">
          <button 
            onClick={() => handleNavClick('hero')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            Home
          </button>
          <button 
            onClick={() => handleNavClick('about')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            About
          </button>
          <button 
            onClick={() => handleNavClick('skills')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button 
            onClick={() => handleNavClick('projects')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button 
            onClick={() => handleNavClick('gallery')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            Gallery
          </button>
          <button 
            onClick={() => handleNavClick('socials')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            Socials
          </button>
          <button 
            onClick={() => handleNavClick('contact')}
            className="px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Desktop CTA Button */}
        <a
          href="https://wa.me/923162563671"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs lg:text-sm font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-md transition-all cursor-pointer shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4 text-emerald-200" />
          <span>WhatsApp Kashif</span>
        </a>
      </div>

      {/* MOBILE HEADER (md:hidden) */}
      <div className="md:hidden pointer-events-auto bg-[#1c1c1e] text-white rounded-full border border-neutral-800/90 shadow-2xl px-6 py-3.5 flex items-center justify-between w-full max-w-xl transition-all duration-300">
        
        {/* Brand Name in Tracked Serif Font */}
        <button 
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-2 text-left cursor-pointer focus:outline-none group"
        >
          <div className="w-6 h-6 rounded-full overflow-hidden bg-neutral-900 border border-white/20 shadow-md flex items-center justify-center">
            <img 
              src="https://i.ibb.co/wNJNftSz/file-000000002b408208bb76d1750b10204c.png" 
              alt="Kashif Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-serifheading text-lg sm:text-xl font-normal tracking-[0.25em] text-white uppercase group-hover:text-red-400 transition-colors">
            KASHIF VISUALS
          </span>
        </button>

        {/* Hamburger Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-white hover:text-red-400 p-1 rounded-full transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Floating Menu Drawer for Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden pointer-events-auto absolute top-20 inset-x-4 max-w-md mx-auto bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-3 text-neutral-200 animate-in fade-in zoom-in duration-200">
          <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-1 border-b border-neutral-800 pb-2 flex justify-between items-center">
            <span>Navigation Menu</span>
            <span className="text-[10px] text-red-400">@kashif_panhwer05</span>
          </div>

          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>Home Stage</span>
          </button>

          <button 
            onClick={() => handleNavClick('about')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 text-red-400" />
            <span>About Me & Interests</span>
          </button>

          <button 
            onClick={() => handleNavClick('gallery')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl bg-red-950/40 border border-red-800/40 hover:bg-red-900/60 text-sm font-semibold text-red-300 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-red-400" />
            <span>Visual Gallery & Photo Folders</span>
          </button>

          <button 
            onClick={() => handleNavClick('skills')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span>Skills & Tech Stack</span>
          </button>

          <button 
            onClick={() => handleNavClick('socials')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-pink-400" />
            <span>Social Handles (TikTok & IG)</span>
          </button>

          <button 
            onClick={() => handleNavClick('projects')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <FolderGit2 className="w-4 h-4 text-amber-400" />
            <span>Live Web Projects</span>
          </button>

          <button 
            onClick={() => handleNavClick('motivation')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <Quote className="w-4 h-4 text-purple-400" />
            <span>Developer Motivation</span>
          </button>

          <button 
            onClick={() => handleNavClick('contact')} 
            className="flex items-center gap-3 text-left py-2.5 px-3 rounded-xl hover:bg-neutral-800 text-sm font-medium transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 text-blue-400" />
            <span>Contact Details</span>
          </button>

          <a
            href="https://wa.me/923162563671"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
            <span>WhatsApp Kashif: +92 316 2563671</span>
          </a>
        </div>
      )}
    </header>
  );
};
