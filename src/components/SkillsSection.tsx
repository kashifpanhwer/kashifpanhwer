import React, { useState } from 'react';
import { 
  Cpu, 
  Code2, 
  Globe, 
  Terminal, 
  Video, 
  Palette, 
  TrendingUp, 
  Lightbulb, 
  Sparkles, 
  Zap, 
  Layers, 
  CheckCircle2 
} from 'lucide-react';
import { motion } from 'motion/react';

interface SkillItem {
  id: string;
  title: string;
  category: 'ai' | 'dev' | 'creative' | 'growth';
  icon: React.ElementType;
  level: string;
  desc: string;
  tags: string[];
}

export const SkillsSection: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const skillCards: SkillItem[] = [
    {
      id: 'ai-enthusiast',
      title: 'AI Enthusiast',
      category: 'ai',
      icon: Cpu,
      level: 'Advanced',
      desc: 'Exploring cutting-edge generative AI models, LLM integration, prompt engineering, and intelligent automation.',
      tags: ['LLMs', 'Prompting', 'AI Workflows', 'Automation']
    },
    {
      id: 'ai-developer',
      title: 'AI Developer',
      category: 'ai',
      icon: Code2,
      level: 'Intermediate',
      desc: 'Building smart web tools with Gemini API, OpenAI APIs, automated chatbot interfaces, and AI photo editing apps.',
      tags: ['Gemini API', 'REST Endpoints', 'AI Web Apps']
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      category: 'dev',
      icon: Globe,
      level: 'Expert',
      desc: 'Crafting ultra-responsive single-page applications, custom portfolio sites, and interactive web tools with React.js.',
      tags: ['React.js', 'HTML5', 'CSS3', 'Vite', 'Vercel']
    },
    {
      id: 'soft-dev',
      title: 'Software Development',
      category: 'dev',
      icon: Terminal,
      level: 'Expert',
      desc: 'Modular TypeScript architecture, state management, client-side caching, and clean maintainable codebases.',
      tags: ['JavaScript ES6+', 'TypeScript', 'Clean Code', 'Git']
    },
    {
      id: 'video-editing',
      title: 'Video Editing',
      category: 'creative',
      icon: Video,
      level: 'Advanced',
      desc: 'Producing high-engagement short-form video content, motion graphics, audio sync, and visual effects for digital platforms.',
      tags: ['CapCut Pro', 'Premiere', 'Reels / Shorts', 'Color Grading']
    },
    {
      id: 'graphic-design',
      title: 'Graphic Designing',
      category: 'creative',
      icon: Palette,
      level: 'Expert',
      desc: 'Creating double exposure visuals, brand identity, thumbnail designs, custom vector logos, and UI banners.',
      tags: ['UI/UX Design', 'Photoshop', 'Canva Pro', 'Brand Assets']
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      category: 'growth',
      icon: TrendingUp,
      level: 'Advanced',
      desc: 'Growth strategies, social media presence management, traffic generation, and audience engagement optimization.',
      tags: ['SEO', 'Content Strategy', 'Social Growth', 'Analytics']
    },
    {
      id: 'creative-thinking',
      title: 'Creative Thinking',
      category: 'creative',
      icon: Lightbulb,
      level: 'Expert',
      desc: 'Solving complex design problems with out-of-the-box conceptual layouts, interactive components, and sleek aesthetics.',
      tags: ['Problem Solving', 'UI Innovation', 'UX Research']
    },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 px-4 max-w-7xl mx-auto w-full">
      {/* Dark Outer Container Box matching reference image style */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7 }}
        className="bg-[#0a0a0a] border border-neutral-800/90 rounded-3xl p-6 sm:p-12 text-white shadow-2xl relative overflow-hidden"
      >
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-glow" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14 relative z-10">
          <div className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-700/80 text-amber-400 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>VERSATILE SKILLSET</span>
          </div>

          <h2 className="font-['Bebas_Neue'] text-5xl sm:text-6xl lg:text-7xl tracking-wider text-white uppercase font-normal">
            MY SKILLS
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base max-w-xl mt-2 font-sansbody">
            Combining software engineering, artificial intelligence, video production, and creative visual design.
          </p>
        </div>

        {/* 8-Card Grid Exactly Matching Image Layout & Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {skillCards.map((skill, index) => {
            const IconComp = skill.icon;
            const isSelected = selectedSkill?.id === skill.id;

            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => setSelectedSkill(isSelected ? null : skill)}
                className={`bg-[#141414] border ${
                  isSelected ? 'border-amber-400 bg-[#1e1a14] ring-1 ring-amber-400/50' : 'border-neutral-800/90 hover:border-amber-500/60 hover:bg-[#1a1917]'
                } rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer group shadow-lg relative overflow-hidden`}
              >
                {/* Glow pill behind icon */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-4 group-hover:bg-amber-500 group-hover:text-black group-hover:scale-110 transition-all duration-300 shadow-inner">
                  <IconComp className="w-7 h-7 sm:w-8 sm:h-8 transition-transform" />
                </div>

                <h3 className="font-bold text-white text-sm sm:text-base lg:text-lg tracking-wide group-hover:text-amber-400 transition-colors font-sansbody leading-tight">
                  {skill.title}
                </h3>

                <span className="text-[11px] font-mono text-amber-400/80 bg-amber-500/10 px-2.5 py-0.5 rounded-full mt-2 font-medium border border-amber-500/20">
                  {skill.level}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Skill Details Modal / Accordion Drawer when clicked */}
        {selectedSkill && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-8 bg-[#181818] border border-amber-500/40 rounded-2xl p-6 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 font-bold text-sm uppercase tracking-wider font-mono">
                  {selectedSkill.title} Overview
                </span>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full font-bold">
                  {selectedSkill.level}
                </span>
              </div>
              <p className="text-neutral-300 text-sm font-sansbody leading-relaxed">
                {selectedSkill.desc}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedSkill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-neutral-800 text-neutral-200 text-xs px-3 py-1 rounded-lg border border-neutral-700 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedSkill(null)}
              className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0 active:scale-95"
            >
              Close Details
            </button>
          </motion.div>
        )}

        {/* Internal Navigation Links for SEO */}
        <div className="mt-10 pt-6 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-medium font-sansbody relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-neutral-500 font-mono">NEXT SECTIONS:</span>
            <a 
              href="#gallery" 
              title="Browse Mr Kashif Visual Photo Gallery"
              className="text-red-400 hover:text-red-300 underline underline-offset-4 flex items-center gap-1 transition-colors"
            >
              <span>🖼️ View Visual Photo Gallery</span>
            </a>
            <span className="text-neutral-600">•</span>
            <a 
              href="#socials" 
              title="Connect on Instagram & TikTok with Mr Kashif"
              className="text-neutral-400 hover:text-white underline underline-offset-4 flex items-center gap-1 transition-colors"
            >
              <span>🌐 Social Media Links</span>
            </a>
          </div>

          <a 
            href="#contact" 
            title="Hire Mr Kashif - Best Web Developer in Sindh"
            className="text-emerald-400 hover:text-emerald-300 font-bold underline underline-offset-4 flex items-center gap-1 transition-colors"
          >
            <span>💬 Hire Mr Kashif &rarr;</span>
          </a>
        </div>

      </motion.div>
    </section>
  );
};

