import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';

interface PortfolioSectionProps {
  onOpenToolsModal: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenToolsModal }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ['All', 'UI/UX Design', 'Landing Page', 'Wireframe', 'Web App'];

  const projects = [
    {
      id: 'food-express',
      title: 'Food Express - Food Delivery Solution',
      category: 'UI/UX Design',
      description:
        'An intuitive on-demand food delivery mobile and web application featuring real-time tracking, seamless checkout, and dynamic restaurant discovery.',
      tags: ['Mobile App', 'UI/UX Design', 'React Native', 'Figma'],
      link: '/web-hosting.html',
      isExternal: false,
      previewBg: 'from-amber-500/10 to-orange-500/20',
      mockupType: 'food-app',
    },
    {
      id: 'ai-tools-suite',
      title: 'Kashif Tech - AI Tools & Hosting Suite',
      category: 'Web App',
      description:
        'A full-stack suite of production-ready AI utilities including client-side background remover, CV maker, TikTok downloader, and live HTML/CSS hosting.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'AI APIs'],
      link: '/bg-remover.html',
      isExternal: false,
      previewBg: 'from-blue-500/10 to-indigo-500/20',
      mockupType: 'ai-suite',
    },
    {
      id: 'visual-vault',
      title: 'PicsArt Creative Showcase & 3D Vault',
      category: 'Landing Page',
      description:
        'A high-performance visual gallery and digital asset repository featuring interactive 3D folder animation states, HD lightboxes, and smooth transitions.',
      tags: ['Interactive 3D', 'Photo Vault', 'Animation'],
      link: '#',
      isExternal: false,
      previewBg: 'from-purple-500/10 to-pink-500/20',
      mockupType: 'vault',
    },
    {
      id: 'saas-analytics',
      title: 'Nova Growth - SaaS Analytics Dashboard',
      category: 'Wireframe',
      description:
        'A streamlined enterprise data visualizer with dark-mode analytics, conversion tracking charts, and automated team collaboration workflows.',
      tags: ['Dashboard', 'Data Viz', 'SaaS Wireframe'],
      link: '#',
      isExternal: false,
      previewBg: 'from-emerald-500/10 to-teal-500/20',
      mockupType: 'dashboard',
    },
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const currentProject = filteredProjects[currentIndex] || filteredProjects[0];

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-white text-neutral-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header Matching Reference */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight leading-[1.15]"
            >
              Let&apos;s Have a Look at
              <br />
              my <span className="text-[#FF532A]">Portfolio</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <button
              onClick={onOpenToolsModal}
              className="bg-[#FF532A] hover:bg-[#e0431b] text-white px-7 py-3 rounded-full text-sm font-outfit font-bold flex items-center gap-1.5 transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              <span>See More</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Interactive Device Mockup Slider (Matching Reference with Left/Right Arrows) */}
        <div className="relative mb-8">
          
          {/* Carousel Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 flex items-center justify-center shadow-xl transition-transform hover:scale-105 cursor-pointer"
            aria-label="Previous Project"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#FF532A] text-white hover:bg-[#e0431b] flex items-center justify-center shadow-xl transition-transform hover:scale-105 cursor-pointer"
            aria-label="Next Project"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* 2-Card Preview Display Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-2 sm:px-6">
            
            {/* Project Screen 1 */}
            <motion.div 
              key={`screen-1-${currentProject.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-50 rounded-3xl p-5 sm:p-6 border border-neutral-200/90 shadow-xl overflow-hidden relative group"
            >
              {/* Web Header Preview Mockup */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-100 min-h-[260px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                  <span className="text-xs font-bold font-outfit text-neutral-900">Fresh Food At Your Fingertips</span>
                  <span className="text-[10px] bg-orange-100 text-[#FF532A] font-bold px-2 py-0.5 rounded-full">v2.4 Active</span>
                </div>
                
                {/* Visual UI Elements Mockup */}
                <div className="grid grid-cols-3 gap-2 my-4">
                  <div className="bg-gradient-to-br from-[#FF532A]/20 to-orange-50 p-2 rounded-xl text-center">
                    <div className="text-lg font-bold text-neutral-900">98%</div>
                    <div className="text-[8px] text-neutral-500">Fast Delivery</div>
                  </div>
                  <div className="bg-neutral-50 p-2 rounded-xl text-center">
                    <div className="text-lg font-bold text-neutral-900">4.9★</div>
                    <div className="text-[8px] text-neutral-500">Rating</div>
                  </div>
                  <div className="bg-neutral-50 p-2 rounded-xl text-center">
                    <div className="text-lg font-bold text-neutral-900">50K+</div>
                    <div className="text-[8px] text-neutral-500">Orders</div>
                  </div>
                </div>

                <div className="bg-[#111111] text-white p-3 rounded-xl flex items-center justify-between">
                  <div className="text-xs font-medium">Get Upto 50% Off Festival Season!</div>
                  <div className="bg-[#FF532A] text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">Order Now</div>
                </div>
              </div>
            </motion.div>

            {/* Project Screen 2 (Mobile Application Screen Mockup) */}
            <motion.div 
              key={`screen-2-${currentProject.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-neutral-50 rounded-3xl p-5 sm:p-6 border border-neutral-200/90 shadow-xl overflow-hidden flex items-center justify-center"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                {/* Left Mini Device */}
                <div className="w-32 sm:w-36 bg-neutral-900 border-2 border-neutral-700 rounded-2xl p-2.5 shadow-2xl text-white">
                  <div className="w-10 h-1.5 bg-neutral-700 rounded-full mx-auto mb-2" />
                  <div className="text-[10px] font-bold mb-1 text-[#FF532A]">Food Express</div>
                  <div className="w-full h-16 bg-neutral-800 rounded-lg mb-2 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="h-2 w-3/4 bg-neutral-700 rounded mb-1" />
                  <div className="h-2 w-1/2 bg-neutral-700 rounded" />
                </div>

                {/* Right Device */}
                <div className="w-36 sm:w-44 bg-white border-2 border-neutral-300 rounded-2xl p-3 shadow-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-bold text-neutral-900">Categories</span>
                    <span className="text-[8px] text-[#FF532A] font-bold">See All</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 mb-2">
                    <div className="bg-orange-50 p-2 rounded-lg text-center">
                      <span className="text-[9px] font-bold text-neutral-800">Pizza 🍕</span>
                    </div>
                    <div className="bg-orange-50 p-2 rounded-lg text-center">
                      <span className="text-[9px] font-bold text-neutral-800">Burger 🍔</span>
                    </div>
                  </div>
                  <div className="w-full py-1.5 bg-[#FF532A] text-white text-[9px] font-bold rounded-lg text-center">
                    Check Cart (2 Items)
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Category Pills Bar (Matching Reference) */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setCurrentIndex(0);
              }}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-outfit font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-neutral-900 text-white shadow-md font-bold'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Project Title & Description (Matching Reference) */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div 
            onClick={onOpenToolsModal}
            className="inline-flex items-center gap-2 cursor-pointer group"
          >
            <h3 className="text-xl sm:text-2xl font-bold font-outfit text-neutral-900 group-hover:text-[#FF532A] transition-colors">
              {currentProject.title}
            </h3>
            <div className="w-7 h-7 rounded-full bg-[#FF532A] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <p className="text-xs sm:text-sm font-outfit text-neutral-600 leading-relaxed">
            {currentProject.description}
          </p>
        </div>

      </div>
    </section>
  );
};
