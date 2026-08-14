import React from 'react';
import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';

export const WorkExperienceSection: React.FC = () => {
  const experiences = [
    {
      company: 'Self-Employed / Kashif Tech',
      period: 'Sep 2022 - Present',
      location: 'Sindh, Pakistan (Remote Worldwide)',
      role: 'Lead Full-Stack Developer & Visual Designer',
      description:
        'Architecting high-scale web platforms, responsive full-stack applications, and interactive AI web utilities with modern React, TypeScript, and Tailwind CSS.',
    },
    {
      company: 'Insightancer Studio',
      period: 'Aug 2020 - Sep 2022',
      location: 'Remote',
      role: 'Senior UI/UX & Frontend Engineer',
      description:
        'Developed end-to-end design systems, mobile app interfaces, and component libraries with obsessive attention to micro-interactions and performance.',
    },
    {
      company: 'KG Design & Creative Hub',
      period: 'Feb 2018 - Aug 2020',
      location: 'Mirpurkhas, Sindh',
      role: 'Web Designer & Digital Creator',
      description:
        'Crafted custom client websites, converted conceptual client visions into production-ready web designs, and handled high-resolution visual branding.',
    },
  ];

  return (
    <section id="experience" className="py-20 sm:py-28 bg-white text-neutral-900 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading Matching Reference */}
        <div className="text-center mb-14 sm:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight text-neutral-900"
          >
            My Work Experience
          </motion.h2>
        </div>

        {/* Vertical Timeline Matching Reference (Left: Company/Period, Center: Dotted line with Orange Rings, Right: Role/Desc) */}
        <div className="relative">
          
          <div className="space-y-12 sm:space-y-16">
            {experiences.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="grid grid-cols-1 md:grid-cols-[1fr_auto_1.4fr] gap-4 sm:gap-8 items-start relative group"
              >
                {/* Left Column: Company & Period */}
                <div className="md:text-left space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold font-outfit text-neutral-900 group-hover:text-[#FF532A] transition-colors">
                    {item.company}
                  </h3>
                  <p className="text-xs sm:text-sm font-outfit font-medium text-neutral-500">
                    {item.period}
                  </p>
                </div>

                {/* Center Column: Dotted Vertical Line & Orange Marker (Desktop) */}
                <div className="hidden md:flex flex-col items-center justify-center relative self-stretch">
                  {/* Orange Ring Dot */}
                  <div className="w-6 h-6 rounded-full border-2 border-[#FF532A] bg-white flex items-center justify-center shadow-md z-10 group-hover:scale-125 transition-transform duration-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF532A]" />
                  </div>
                  {/* Dotted Vertical Connector Line */}
                  {index !== experiences.length - 1 && (
                    <div className="w-0.5 flex-1 border-r-2 border-dotted border-[#FF532A]/50 my-2" />
                  )}
                </div>

                {/* Right Column: Role & Description */}
                <div className="space-y-2 bg-neutral-50 md:bg-transparent p-4 md:p-0 rounded-2xl border md:border-none border-neutral-200">
                  <h4 className="text-base sm:text-lg font-bold font-outfit text-neutral-900 flex items-center gap-2">
                    <span className="md:hidden w-2.5 h-2.5 rounded-full bg-[#FF532A] inline-block" />
                    <span>{item.role}</span>
                  </h4>
                  <p className="text-xs sm:text-sm font-outfit text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
