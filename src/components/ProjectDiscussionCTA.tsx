import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Check, PhoneCall, ArrowUpRight } from 'lucide-react';

interface ProjectDiscussionCTAProps {
  onOpenHireMe: () => void;
}

export const ProjectDiscussionCTA: React.FC<ProjectDiscussionCTAProps> = ({ onOpenHireMe }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    setTimeout(() => {
      window.location.href = `mailto:panhwer0098@gmail.com?subject=Project%20Inquiry%20from%20${encodeURIComponent(email)}&body=Hi%20Kashif,%20I%20am%20interested%20in%20discussing%20a%20project.`;
    }, 800);
  };

  return (
    <section id="contact-cta" className="py-20 sm:py-28 bg-white text-neutral-900 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Heading Matching Reference */}
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-outfit tracking-tight text-neutral-900 mb-8 sm:mb-10 leading-[1.15]"
        >
          Have An Awesome Project
          <br />
          Idea? <span className="text-[#FF532A]">Let&apos;s Discuss</span>
        </motion.h2>

        {/* Pill Email Subscription Box Matching Reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-xl mx-auto mb-6"
        >
          <form 
            onSubmit={handleSubmit}
            className="bg-white border-2 border-neutral-300 hover:border-neutral-400 focus-within:border-[#FF532A] rounded-full p-2 pl-5 sm:pl-6 flex items-center justify-between shadow-lg transition-all"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
              <Mail className="w-5 h-5 text-neutral-400 shrink-0" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email Address"
                className="w-full bg-transparent text-xs sm:text-sm font-outfit font-medium text-neutral-900 placeholder:text-neutral-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-[#FF532A] hover:bg-[#e0431b] text-white px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-outfit font-bold shrink-0 transition-colors shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              {isSubmitted ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <span>Book Call</span>
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Trust Badges Below Matching Reference (4.9/5 Average Ratings, 25+ Winning Awards, Certified Product Designer) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-4 sm:gap-8 flex-wrap text-xs sm:text-sm font-outfit font-semibold text-neutral-700"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-[#FF532A] font-bold">✓</span>
            <span>4.9/5 Average Ratings</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[#FF532A] font-bold">✓</span>
            <span>25+ Winning Awards</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[#FF532A] font-bold">✓</span>
            <span>Certified Full-Stack Developer</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
