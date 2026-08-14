import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { FaInstagram, FaWhatsapp, FaTiktok } from 'react-icons/fa6';
import { motion } from 'motion/react';

export const InstagramIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-6 h-6', style }) => (
  <span className={className} style={style}><FaInstagram size="100%" /></span>
);

export const WhatsAppIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-6 h-6', style }) => (
  <span className={className} style={style}><FaWhatsapp size="100%" /></span>
);

export const TikTokIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-6 h-6', style }) => (
  <span className={className} style={style}><FaTiktok size="100%" /></span>
);

export interface SocialMediaItem {
  id: string;
  name: string;
  handle: string;
  url: string;
  brandColor: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

export const socialLinksData = [
  {
    id: 'insta',
    name: 'Instagram',
    handle: '@kashif_panhwer05',
    url: 'https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj',
    brandColor: '#E1306C',
    icon: InstagramIcon,
  },
  {
    id: 'wa',
    name: 'WhatsApp',
    handle: '+92 316 2563671',
    url: 'https://wa.me/923162563671',
    brandColor: '#25D366',
    icon: WhatsAppIcon,
  },
  {
    id: 'tt',
    name: 'TikTok',
    handle: '@kashifcrypt',
    url: 'https://www.tiktok.com/@kashifcrypt',
    brandColor: '#00F2EA',
    icon: TikTokIcon,
  },
];

export const SocialLinksSection: React.FC = () => {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleCopy = (url: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <section id="socials" className="py-12 sm:py-16 px-4 max-w-7xl mx-auto w-full">
      {/* Dark Modern Card Frame */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="bg-[#0b0b0c] border border-neutral-800/90 rounded-3xl p-6 sm:p-14 text-white shadow-2xl relative overflow-hidden flex flex-col items-center text-center"
      >
        {/* Glow backdrop */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-4xl md:text-5xl font-black text-white font-sansbody tracking-widest uppercase mb-3 drop-shadow-md"
        >
          CONNECT WITH ME
        </motion.h2>

        <p className="text-neutral-400 text-xs sm:text-base max-w-lg mb-8 sm:mb-10 font-sansbody font-normal leading-relaxed px-2">
          Follow my creative journey and stay updated with my latest visual projects.
        </p>

        {/* Glassmorphism Icon Cards matching user exact spec */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 w-full max-w-3xl z-10 flex-wrap">
          {socialLinksData.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col items-center group"
              >
                {/* Exact requested glass card */}
                <a 
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[1.75rem] flex items-center justify-center transition-all border border-white/10 border-t-white/30 ring-1 ring-black/20 bg-zinc-900/80 backdrop-blur-xl relative overflow-visible shadow-[0_15px_30px_-10px_rgba(0,0,0,0.8)] hover:scale-110 cursor-pointer"
                >
                  <IconComponent 
                    className="w-7 h-7 sm:w-9 sm:h-9 z-10 transition-transform group-hover:scale-110" 
                    style={{ color: item.brandColor, filter: `drop-shadow(0 0 10px ${item.brandColor})` }}
                  />
                  <div 
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4 blur-[15px] opacity-70 rounded-full z-0 pointer-events-none group-hover:opacity-100 transition-opacity" 
                    style={{ backgroundColor: item.brandColor }}
                  />
                </a>

                {/* Name & Handle underneath */}
                <div className="mt-3 text-center">
                  <span className="text-xs font-bold text-white font-sansbody tracking-wide block group-hover:text-amber-300 transition-colors">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400 block mt-0.5">
                    {item.handle}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Copy Link Bar */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-neutral-800/80 w-full max-w-xl flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs text-neutral-400">
          <span className="font-mono text-[11px] sm:text-xs text-neutral-500 w-full sm:w-auto mb-1 sm:mb-0">Quick Copy Handles:</span>
          {socialLinksData.map((item) => (
            <button
              key={item.id}
              onClick={(e) => handleCopy(item.url, e)}
              className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white px-3 py-1.5 rounded-lg border border-neutral-800 flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95 touch-manipulation min-h-[36px]"
            >
              <span>{item.name}</span>
              {copiedUrl === item.url ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-neutral-500" />
              )}
            </button>
          ))}
        </div>

      </motion.div>
    </section>
  );
};
