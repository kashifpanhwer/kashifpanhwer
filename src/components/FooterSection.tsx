import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Send, Check, MessageCircle, Phone, Mail, MapPin, Globe } from 'lucide-react';

interface FooterSectionProps {
  onOpenHireMe: () => void;
  onNavigate: (sectionId: string) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenHireMe, onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
    setNewsletterEmail('');
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Service', id: 'services' },
    { label: 'Resume', id: 'experience' },
    { label: 'Project', id: 'portfolio' },
  ];

  const socials = [
    { name: 'WhatsApp', href: 'https://wa.me/923162563671?text=Hello%20Kashif%20I%20saw%20your%20portfolio', icon: 'WA' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@kashifcrypt', icon: 'TT' },
    { name: 'Instagram', href: 'https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj', icon: 'IG' },
    { name: 'GitHub', href: 'https://github.com/kashifpanhwer', icon: 'GH' },
  ];

  return (
    <footer id="contact" className="bg-[#111111] text-white pt-16 sm:pt-24 pb-12 overflow-hidden border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Top CTA Row Matching Reference ("Let's Connect there" + "Hire me ↗") */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-800">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-outfit tracking-tight text-white">
            Let&apos;s Connect there
          </h2>

          <button
            onClick={onOpenHireMe}
            className="bg-[#FF532A] hover:bg-[#e0431b] text-white px-8 py-3.5 rounded-full text-sm sm:text-base font-outfit font-bold flex items-center justify-center gap-2 transition-all shadow-xl hover:scale-105 cursor-pointer self-start sm:self-auto"
          >
            <span>Hire me</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* 4-Column Footer Grid Matching Reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 py-12 sm:py-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="space-y-4">
            <div 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden bg-neutral-900 border border-neutral-700 shadow-md group-hover:scale-105 group-hover:border-[#FF532A] transition-all flex items-center justify-center">
                <img 
                  src="https://i.ibb.co/wNJNftSz/file-000000002b408208bb76d1750b10204c.png" 
                  alt="Kashif Logo" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-outfit font-bold text-xl tracking-tight text-white group-hover:text-neutral-200 transition-colors">
                Kashif Panhwer
              </span>
            </div>

            <p className="text-xs text-neutral-400 font-outfit leading-relaxed">
              Full-Stack Developer & Product Designer based in Mirpurkhas, Sindh, Pakistan. Delivering high-performance web engineering and modern digital solutions worldwide.
            </p>

            {/* Social Icons matching Reference */}
            <div className="flex items-center gap-2 pt-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-[#FF532A] text-white text-xs font-mono font-bold flex items-center justify-center transition-colors shadow-sm"
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-outfit text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-outfit text-neutral-400">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#FF532A] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-outfit text-white uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-2 text-xs font-outfit text-neutral-400">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF532A]" />
                <a href="tel:+923162563671" className="hover:text-white transition-colors">+92 316 2563671</a>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#FF532A]" />
                <span className="hover:text-white transition-colors">www.kashiftech.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF532A]" />
                <a href="mailto:panhwer0098@gmail.com" className="hover:text-white transition-colors">panhwer0098@gmail.com</a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF532A]" />
                <span>Mirpurkhas, Sindh, Pakistan</span>
              </p>
            </div>
          </div>

          {/* Column 4: Newsletter Box Matching Reference */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-outfit text-white uppercase tracking-wider">
              Get the latest information
            </h4>
            
            <form onSubmit={handleNewsletter} className="relative">
              <div className="bg-white rounded-full p-1 pl-4 flex items-center justify-between shadow-md">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-xs font-outfit text-neutral-900 placeholder:text-neutral-400 outline-none pr-2"
                />
                <button
                  type="submit"
                  className="w-8 h-8 rounded-full bg-[#FF532A] hover:bg-[#e0431b] text-white flex items-center justify-center shrink-0 transition-colors shadow-sm cursor-pointer"
                  aria-label="Subscribe"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5 -rotate-45" />}
                </button>
              </div>
            </form>
            {subscribed && (
              <p className="text-[11px] text-emerald-400 font-outfit">
                Thank you for subscribing to updates!
              </p>
            )}
          </div>

        </div>

        {/* Bottom Bar Matching Reference */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-outfit text-neutral-500">
          <p>
            Copyright © 2026 <span className="text-[#FF532A]">Kashif Panhwer</span>. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-neutral-400 transition-colors">User Terms & Conditions</a>
            <span>|</span>
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
