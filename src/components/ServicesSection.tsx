import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Smartphone, Globe, Layout, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onOpenHireMe: () => void;
  onNavigatePortfolio: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenHireMe, onNavigatePortfolio }) => {
  const services = [
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      icon: Smartphone,
      isHighlighted: false,
      description: 'Human-centered wireframes, interactive mobile prototypes, and design systems crafted in Figma.',
      mockupType: 'mobile',
      tags: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
    },
    {
      id: 'web-dev',
      title: 'Web Design & Dev',
      icon: Globe,
      isHighlighted: true,
      description: 'Production-ready full-stack applications, responsive web portals, and performant React systems.',
      mockupType: 'web',
      tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Next.js'],
    },
    {
      id: 'landing-page',
      title: 'Landing Page & Apps',
      icon: Layout,
      isHighlighted: false,
      description: 'High-converting SaaS landing pages, custom web tools, and SEO-optimized digital platforms.',
      mockupType: 'dashboard',
      tags: ['High Conversion', 'SEO Friendly', 'Speed Optimized', 'Analytics'],
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#111111] text-white overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight"
            >
              My <span className="text-[#FF532A]">Services</span>
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-neutral-400 font-outfit text-sm sm:text-base max-w-md leading-relaxed"
          >
            Delivering end-to-end digital solutions from intuitive interface wireframing to high-performance full-stack web applications and scalable platforms.
          </motion.p>
        </div>

        {/* 3 Interactive Service Cards Grid Matching Reference Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                onClick={onNavigatePortfolio}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 min-h-[380px] sm:min-h-[420px] ${
                  service.isHighlighted
                    ? 'bg-[#FF532A] text-white shadow-[0_20px_40px_rgba(255,83,42,0.3)]'
                    : 'bg-[#1C1C1C] text-white border border-neutral-800 hover:border-neutral-700 shadow-xl'
                }`}
              >
                {/* Card Title & Icon */}
                <div className="flex items-center justify-between z-10">
                  <h3 className="text-xl sm:text-2xl font-bold font-outfit tracking-tight">
                    {service.title}
                  </h3>
                  <div className={`p-2 rounded-xl ${service.isHighlighted ? 'bg-white/20' : 'bg-neutral-800'}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Center Visual Mockup Box Sticking Up (Matching Reference) */}
                <div className="my-6 relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden flex items-center justify-center p-3 bg-black/25 backdrop-blur-xs border border-white/10 group-hover:scale-[1.03] transition-transform duration-500">
                  
                  {service.mockupType === 'mobile' && (
                    <div className="flex items-center gap-2">
                      {/* Left tilted mini phone */}
                      <div className="w-20 sm:w-24 bg-neutral-900 border-2 border-neutral-700 rounded-xl p-1.5 shadow-2xl -rotate-6 transform">
                        <div className="w-full h-2 bg-neutral-800 rounded-full mb-1.5" />
                        <div className="w-full h-12 bg-neutral-800/80 rounded-md mb-1" />
                        <div className="grid grid-cols-2 gap-1">
                          <div className="h-6 bg-[#FF532A]/80 rounded" />
                          <div className="h-6 bg-neutral-800 rounded" />
                        </div>
                      </div>
                      {/* Center main phone mockup */}
                      <div className="w-24 sm:w-28 bg-neutral-950 border-2 border-neutral-600 rounded-2xl p-2 shadow-2xl z-10">
                        <div className="w-8 h-1.5 bg-neutral-700 rounded-full mx-auto mb-2" />
                        <div className="w-full h-14 bg-gradient-to-br from-amber-500/30 to-[#FF532A]/40 rounded-lg p-1 mb-1.5 flex flex-col justify-end">
                          <span className="text-[7px] font-bold text-white leading-none">Fresh Food App</span>
                        </div>
                        <div className="space-y-1">
                          <div className="w-full h-2 bg-neutral-800 rounded" />
                          <div className="w-3/4 h-2 bg-neutral-800 rounded" />
                        </div>
                      </div>
                    </div>
                  )}

                  {service.mockupType === 'web' && (
                    <div className="w-full max-w-[220px] bg-white text-neutral-900 rounded-xl shadow-2xl p-2.5 overflow-hidden border border-white/20">
                      {/* Browser header bar */}
                      <div className="flex items-center gap-1 mb-2 pb-1 border-b border-neutral-100">
                        <span className="w-2 h-2 rounded-full bg-red-400 block" />
                        <span className="w-2 h-2 rounded-full bg-amber-400 block" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400 block" />
                        <span className="text-[8px] font-mono text-neutral-400 ml-1">kashiftech.com</span>
                      </div>
                      {/* Hero content mockup */}
                      <div className="space-y-1.5">
                        <div className="w-3/4 h-2.5 bg-neutral-900 rounded" />
                        <div className="w-1/2 h-1.5 bg-neutral-400 rounded" />
                        <div className="w-full h-10 bg-gradient-to-r from-[#FF532A]/20 to-orange-100 rounded-md flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-[#FF532A]" />
                        </div>
                        <div className="flex gap-1 pt-1">
                          <div className="flex-1 h-3 bg-[#FF532A] rounded-sm" />
                          <div className="flex-1 h-3 bg-neutral-200 rounded-sm" />
                        </div>
                      </div>
                    </div>
                  )}

                  {service.mockupType === 'dashboard' && (
                    <div className="w-full max-w-[220px] bg-neutral-900 border border-neutral-700 rounded-xl p-2.5 shadow-2xl text-white">
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-12 h-2 bg-[#FF532A] rounded" />
                        <div className="w-4 h-4 rounded-full bg-neutral-700" />
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 mb-2">
                        <div className="bg-neutral-800 p-1.5 rounded">
                          <div className="text-[7px] text-neutral-400">Total Visits</div>
                          <div className="text-[10px] font-bold text-white">128.4K</div>
                        </div>
                        <div className="bg-neutral-800 p-1.5 rounded">
                          <div className="text-[7px] text-neutral-400">Growth</div>
                          <div className="text-[10px] font-bold text-emerald-400">+34.2%</div>
                        </div>
                      </div>
                      <div className="w-full h-6 bg-neutral-800 rounded flex items-end gap-1 p-1">
                        <div className="w-1/5 h-2 bg-[#FF532A] rounded-t" />
                        <div className="w-1/5 h-4 bg-[#FF532A] rounded-t" />
                        <div className="w-1/5 h-3 bg-[#FF532A] rounded-t" />
                        <div className="w-1/5 h-5 bg-white rounded-t" />
                        <div className="w-1/5 h-4 bg-[#FF532A] rounded-t" />
                      </div>
                    </div>
                  )}

                </div>

                {/* Bottom Row: Description & Circular Arrow Button */}
                <div className="flex items-end justify-between gap-4 z-10">
                  <p className={`text-xs font-outfit leading-relaxed line-clamp-2 ${
                    service.isHighlighted ? 'text-white/90' : 'text-neutral-400'
                  }`}>
                    {service.description}
                  </p>

                  <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg ${
                    service.isHighlighted
                      ? 'bg-neutral-900 text-white hover:bg-neutral-950'
                      : 'bg-neutral-800 text-white hover:bg-[#FF532A]'
                  }`}>
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
