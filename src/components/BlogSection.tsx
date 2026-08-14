import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface BlogSectionProps {
  onOpenToolsModal: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onOpenToolsModal }) => {
  const posts = [
    {
      id: 1,
      tag: 'Creative UI/UX',
      title: 'Design Unraveled: Behind the Scenes of Creative UI/UX Magic',
      author: 'Kashif Panhwer',
      date: '22 July 2026',
      image: 'https://i.ibb.co/4w8d6mMs/Picsart-26-04-15-19-29-14-862.jpg',
      isHighlighted: false,
    },
    {
      id: 2,
      tag: 'User Experience',
      title: 'Beyond Aesthetics: Crafting Intuitive UX, Mobile Apps & Web Tools',
      author: 'Kashif Panhwer',
      date: '22 July 2026',
      image: 'https://i.ibb.co/DDqqPcf2/Picsart-26-04-15-19-02-56-861.jpg',
      isHighlighted: true,
    },
    {
      id: 3,
      tag: 'Full-Stack Dev',
      title: 'Pixels & Insights: High-Performance Architecture & Cloud Engineering',
      author: 'Kashif Panhwer',
      date: '22 July 2026',
      image: 'https://i.ibb.co/svQH7d55/KASHIF-EDIT-1000293147-4k.png',
      isHighlighted: false,
    },
  ];

  return (
    <section id="blog" className="py-20 sm:py-28 bg-white text-neutral-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header Matching Reference */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight leading-[1.15]"
            >
              From my
              <br />
              <span className="text-neutral-900">blog post & insights</span>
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
              <span>View All</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* 3 Blog Cards Grid Matching Reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              onClick={onOpenToolsModal}
              className="group cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Rounded Corners */}
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden mb-5 bg-neutral-100 shadow-md">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Tag Pill */}
                <div className="mb-2">
                  <span className="text-xs font-bold font-outfit text-neutral-500 uppercase tracking-wider">
                    {post.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold font-outfit text-neutral-900 leading-snug group-hover:text-[#FF532A] transition-colors mb-3">
                  {post.title}
                </h3>
              </div>

              {/* Author, Date & Circle Arrow Button */}
              <div className="flex items-center justify-between pt-3 border-t border-neutral-100 mt-2">
                <div className="text-xs font-outfit font-medium text-neutral-500">
                  <span className="text-[#FF532A] mr-1.5">•</span>
                  <span>{post.author}</span>
                  <span className="mx-1.5">•</span>
                  <span>{post.date}</span>
                </div>

                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110 shadow-md ${
                  post.isHighlighted
                    ? 'bg-[#FF532A] text-white'
                    : 'bg-neutral-900 text-white group-hover:bg-[#FF532A]'
                }`}>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
