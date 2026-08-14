import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, MessageCircle, Wrench, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenHireMe: () => void;
  onOpenTools: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHireMe, onOpenTools, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'experience', 'portfolio', 'testimonials', 'blog', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Service', id: 'services' },
    { label: 'Resume', id: 'experience' },
    { label: 'Project', id: 'portfolio' },
    { label: 'Contact Us', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        
        {/* Pill Nav Container Matching Reference */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={`w-full bg-[#111111]/95 backdrop-blur-md text-white rounded-full px-4 sm:px-6 py-2 sm:py-2.5 shadow-2xl border border-white/10 flex items-center justify-between pointer-events-auto transition-all ${
            isScrolled ? 'shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-white/15' : ''
          }`}
        >
          {/* Left Nav items (Desktop) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            {navLinks.slice(0, 3).map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-outfit font-medium transition-colors cursor-pointer ${
                  activeSection === link.id ? 'text-[#FF532A] font-semibold' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Center Brand Logo Matching Reference (Circle + Name) */}
          <div 
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden bg-neutral-900 border border-white/20 shadow-md group-hover:scale-105 group-hover:border-[#FF532A] transition-all flex items-center justify-center">
              <img 
                src="https://i.ibb.co/wNJNftSz/file-000000002b408208bb76d1750b10204c.png" 
                alt="Kashif Logo" 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-outfit font-bold text-base tracking-tight text-white group-hover:text-neutral-200 transition-colors">
              Kashif
            </span>
          </div>

          {/* Right Nav items (Desktop) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            {navLinks.slice(3).map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-outfit font-medium transition-colors cursor-pointer ${
                  activeSection === link.id ? 'text-[#FF532A] font-semibold' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* DEDICATED TOOLS BUTTON IN NAVBAR */}
            <button
              onClick={onOpenTools}
              className="bg-neutral-800 hover:bg-[#FF532A] text-white px-3.5 py-1.5 rounded-full text-xs font-outfit font-bold flex items-center gap-1.5 transition-all border border-neutral-700 hover:border-[#FF532A] shadow-sm cursor-pointer"
              title="Open AI & Web Tools Suite"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Tools</span>
            </button>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenTools}
              className="bg-neutral-800 hover:bg-[#FF532A] text-white px-3 py-1 rounded-full text-xs font-outfit font-bold flex items-center gap-1 border border-neutral-700 shadow-sm cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Tools</span>
            </button>
            <button
              onClick={onOpenHireMe}
              className="bg-[#FF532A] text-white px-3 py-1 rounded-full text-xs font-outfit font-bold flex items-center gap-1 shadow-sm cursor-pointer"
            >
              <span>Hire</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-neutral-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>

      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="md:hidden mt-2 max-w-sm mx-auto bg-[#111111] border border-white/10 rounded-2xl p-4 shadow-2xl pointer-events-auto text-white space-y-2"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-outfit font-medium transition-colors ${
                  activeSection === link.id ? 'bg-[#FF532A] text-white font-bold' : 'text-neutral-300 hover:bg-neutral-800'
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* Mobile Tools Button */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenTools();
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-outfit font-bold bg-neutral-800 hover:bg-neutral-700 text-amber-300 flex items-center justify-between border border-neutral-700"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI & Web Tools Suite</span>
              </div>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="pt-2 border-t border-neutral-800 flex gap-2">
              <a
                href="https://wa.me/923162563671?text=Hello%20Mr%20Kashif,%20I%20want%20to%20hire%20you%20for%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-outfit font-bold flex items-center justify-center gap-1.5 text-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenHireMe();
                }}
                className="flex-1 py-2 px-3 bg-[#FF532A] hover:bg-[#e0431b] rounded-xl text-xs font-outfit font-bold flex items-center justify-center gap-1 text-white"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
