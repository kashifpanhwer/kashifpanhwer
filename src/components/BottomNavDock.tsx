import React, { useState } from 'react';
import { Home, Briefcase, Code2, User, Image } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavDockProps {
  onNavigate: (sectionId: string) => void;
}

export const BottomNavDock: React.FC<BottomNavDockProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('hero');

  const handleNav = (id: string) => {
    setActiveTab(id);
    onNavigate(id);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="md:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-neutral-200/90 text-neutral-800 shadow-[0_10px_30px_rgba(0,0,0,0.15)] rounded-full px-5 py-2.5 flex items-center justify-between max-w-xs w-full relative">
        
        <button 
          onClick={() => handleNav('hero')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold transition-all ${
            activeTab === 'hero' ? 'text-red-600 scale-105' : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>

        <button 
          onClick={() => handleNav('visual-showcase')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold transition-all ${
            activeTab === 'visual-showcase' || activeTab === 'gallery' ? 'text-red-600 scale-105' : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Image className="w-4 h-4" />
          <span>Visuals</span>
        </button>

        {/* Center Accent Button */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => handleNav('projects')}
          className="w-11 h-11 rounded-full bg-gradient-to-r from-red-600 to-emerald-600 text-white flex items-center justify-center shadow-lg cursor-pointer shrink-0"
          title="Open AI Tools & Apps"
        >
          <Briefcase className="w-5 h-5 text-white stroke-[2.25]" />
        </motion.button>

        <button 
          onClick={() => handleNav('skills')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold transition-all ${
            activeTab === 'skills' ? 'text-red-600 scale-105' : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Skills</span>
        </button>

        <button 
          onClick={() => handleNav('contact')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold transition-all ${
            activeTab === 'contact' ? 'text-red-600 scale-105' : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Contact</span>
        </button>

      </div>
    </motion.div>
  );
};
