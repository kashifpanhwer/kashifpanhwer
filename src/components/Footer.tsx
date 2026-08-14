import React from 'react';
import { Sparkles, Mail } from 'lucide-react';
import { TikTokIcon, InstagramIcon, WhatsAppIcon } from './SocialLinks';

interface FooterProps {
  onOpenGetStarted: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0f0f0f] text-white pt-12 pb-24 sm:pb-12 px-4 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Call to Action in Footer */}
        <div className="bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-neutral-800 rounded-3xl p-6 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 z-10 max-w-xl">
            <span className="text-red-500 text-xs font-bold uppercase tracking-widest">Let's Build Something Great Together</span>
            <h3 className="font-serifheading text-2xl sm:text-4xl font-normal text-white">
              Have a web project in mind?
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm font-sansbody">
              Reach out directly to Kashif Panhwer for web application development, custom frontends, and React solutions.
            </p>
          </div>

          <a
            href="https://wa.me/923162563671"
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full flex items-center gap-2 transition-all shadow-xl active:scale-95 shrink-0 cursor-pointer touch-manipulation min-h-[44px]"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
            <span>Chat on WhatsApp: +92 316 2563671</span>
          </a>

          <div className="absolute right-0 bottom-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-neutral-400">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center text-white text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="font-bold text-xl tracking-tight font-sansbody">Kashif Panhwer</span>
            </div>
            <p className="text-neutral-400 leading-relaxed font-sansbody max-w-sm">
              Expert Web Developer crafting modern, high-performance web applications with React, JavaScript, HTML, CSS, and modern UI frameworks.
            </p>

            {/* Social Links Row */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://tiktok.com/@kashif_panhwer05"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 hover:border-cyan-400 flex items-center justify-center text-white hover:text-cyan-400 transition-all cursor-pointer touch-manipulation"
                title="TikTok: @kashif_panhwer05"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 hover:border-pink-400 flex items-center justify-center text-white hover:text-pink-400 transition-all cursor-pointer touch-manipulation"
                title="Instagram: @kashif_panhwer05"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/923162563671"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 hover:border-emerald-400 flex items-center justify-center text-white hover:text-emerald-400 transition-all cursor-pointer touch-manipulation"
                title="WhatsApp: +92 316 2563671"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onNavigate('hero')} className="hover:text-white transition-colors cursor-pointer py-1">Top</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer py-1">About Me</button></li>
              <li><button onClick={() => onNavigate('skills')} className="hover:text-white transition-colors cursor-pointer py-1">Skills & Tech</button></li>
              <li><button onClick={() => onNavigate('socials')} className="hover:text-white transition-colors cursor-pointer py-1">Social Handles</button></li>
              <li><button onClick={() => onNavigate('projects')} className="hover:text-white transition-colors cursor-pointer py-1">Live Projects</button></li>
              <li><button onClick={() => onNavigate('motivation')} className="hover:text-white transition-colors cursor-pointer py-1">Motivation Quotes</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer py-1">Contact Details</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Direct Contact</h4>
            <ul className="space-y-2 font-sansbody">
              <li className="flex items-center gap-2 text-neutral-300">
                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" />
                <a href="https://wa.me/923162563671" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  +92 316 2563671
                </a>
              </li>
              <li className="flex items-center gap-2 text-neutral-300">
                <Mail className="w-3.5 h-3.5 text-red-400" />
                <a href="mailto:kashifpanhwe@gmail.com" className="hover:text-white break-all">
                  kashifpanhwe@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Kashif Panhwer. All rights reserved.</p>
          <p className="text-neutral-400">Crafted with React & Tailwind CSS</p>
        </div>

      </div>
    </footer>
  );
};


