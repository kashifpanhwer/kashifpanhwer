import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, Check, Copy, Play, Sparkles
} from 'lucide-react';
import { FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6';

export const SocialProfilesSection: React.FC = () => {
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedLink(url);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const kashifPhoto = 'https://i.ibb.co/svQH7d55/KASHIF-EDIT-1000293147-4k.png';

  return (
    <section id="socials" className="py-20 sm:py-28 bg-[#0D0D0E] text-white overflow-hidden relative border-t border-neutral-800/80">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FF532A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 text-[#FF532A] font-outfit text-xs uppercase tracking-widest font-bold mb-3 bg-[#FF532A]/10 px-4 py-1.5 rounded-full border border-[#FF532A]/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Social Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight text-white mb-4">
            Follow My Creative Journey
          </h2>
          <p className="text-neutral-400 font-outfit text-sm sm:text-base">
            Stay connected for live web development tutorials, UI/UX breakdowns, and tech engineering updates across all platforms.
          </p>
        </div>

        {/* Social Cards Grid: TikTok + Instagram + WhatsApp */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* ========================================================================= */}
          {/* 1. REALISTIC TIKTOK PROFILE INTERFACE CARD */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#121214] border border-neutral-800 rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-[#00F2EA]/40 transition-all duration-300"
          >
            {/* Top Bar matching TikTok App UI */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800/80 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[#00F2EA] border border-neutral-800 shadow-sm">
                  <FaTiktok size={16} />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-outfit font-bold text-sm text-white tracking-wide">
                      @kashifcrypt
                    </span>
                    <span className="w-4 h-4 rounded-full bg-[#00F2EA] text-black text-[10px] font-bold flex items-center justify-center">
                      ✓
                    </span>
                  </div>
                  <span className="text-[11px] text-neutral-400 font-outfit">TikTok Creator</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy('https://www.tiktok.com/@kashifcrypt')}
                  className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer border border-neutral-800"
                  title="Copy Profile Link"
                >
                  {copiedLink === 'https://www.tiktok.com/@kashifcrypt' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <a
                  href="https://www.tiktok.com/@kashifcrypt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#00F2EA] to-[#FE2C55] text-black hover:opacity-90 px-3.5 py-1 rounded-full text-xs font-outfit font-extrabold flex items-center gap-1 shadow-md transition-transform hover:scale-105"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3 h-3 text-black" />
                </a>
              </div>
            </div>

            {/* Profile Avatar & Name */}
            <div className="flex flex-col items-center text-center my-2">
              <div className="relative mb-3">
                <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-[#00F2EA] via-black to-[#FE2C55] shadow-xl">
                  <img
                    src={kashifPhoto}
                    alt="Kashif Panhwer TikTok"
                    className="w-full h-full rounded-full object-cover object-top border-2 border-black"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#FE2C55] text-white flex items-center justify-center text-xs font-bold border-2 border-black">
                  +
                </div>
              </div>

              <h3 className="text-xl font-bold font-outfit text-white flex items-center gap-1.5">
                <span>Kashif Panhwer</span>
                <span className="text-[#00F2EA] text-sm">✦</span>
              </h3>
              <p className="text-neutral-400 font-outfit text-xs mt-0.5">
                @kashifcrypt
              </p>
            </div>

            {/* TikTok Counter Stats (Following, Followers, Likes) */}
            <div className="flex items-center justify-around py-3.5 px-4 my-4 bg-neutral-900/90 rounded-2xl border border-neutral-800/80">
              <div className="text-center">
                <span className="text-lg sm:text-xl font-black font-outfit text-white block">
                  65
                </span>
                <span className="text-[11px] text-neutral-400 font-outfit font-medium">
                  Following
                </span>
              </div>
              <div className="w-px h-8 bg-neutral-800" />
              <div className="text-center">
                <span className="text-lg sm:text-xl font-black font-outfit text-white block text-[#00F2EA]">
                  10.4K
                </span>
                <span className="text-[11px] text-neutral-400 font-outfit font-medium">
                  Followers
                </span>
              </div>
              <div className="w-px h-8 bg-neutral-800" />
              <div className="text-center">
                <span className="text-lg sm:text-xl font-black font-outfit text-white block text-[#FE2C55]">
                  134.0K
                </span>
                <span className="text-[11px] text-neutral-400 font-outfit font-medium">
                  Likes
                </span>
              </div>
            </div>

            {/* Bio */}
            <div className="text-center px-2 mb-4">
              <p className="text-xs sm:text-sm text-neutral-300 font-outfit leading-relaxed">
                💻 <span className="font-semibold text-white">Developer & Web Designer</span> | Kashif Tech 🚀
                <br />
                ⚡ Coding Tutorials, AI Tools & Web Development Tips
              </p>
            </div>

            {/* TikTok Video Thumbnails Grid Preview */}
            <div className="grid grid-cols-3 gap-2 my-2">
              <div className="relative aspect-[3/4] bg-neutral-900 rounded-xl overflow-hidden group/vid border border-neutral-800">
                <img 
                  src="https://i.ibb.co/4w8d6mMs/Picsart-26-04-15-19-29-14-862.jpg" 
                  alt="TikTok video preview 1"
                  className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5">
                  <span className="text-[10px] font-outfit font-bold text-white flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-white" /> 24.8K
                  </span>
                </div>
                <div className="absolute top-1.5 left-1.5 bg-[#FE2C55] text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                  Pinned
                </div>
              </div>

              <div className="relative aspect-[3/4] bg-neutral-900 rounded-xl overflow-hidden group/vid border border-neutral-800">
                <img 
                  src="https://i.ibb.co/DDqqPcf2/Picsart-26-04-15-19-02-56-861.jpg" 
                  alt="TikTok video preview 2"
                  className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5">
                  <span className="text-[10px] font-outfit font-bold text-white flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-white" /> 88.2K
                  </span>
                </div>
                <div className="absolute top-1.5 left-1.5 bg-[#00F2EA] text-black text-[8px] font-bold px-1.5 py-0.5 rounded">
                  Viral
                </div>
              </div>

              <div className="relative aspect-[3/4] bg-neutral-900 rounded-xl overflow-hidden group/vid border border-neutral-800">
                <img 
                  src="https://i.ibb.co/svQH7d55/KASHIF-EDIT-1000293147-4k.png" 
                  alt="TikTok video preview 3"
                  className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5">
                  <span className="text-[10px] font-outfit font-bold text-white flex items-center gap-1">
                    <Play className="w-2.5 h-2.5 fill-white" /> 45.1K
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 pt-3 border-t border-neutral-800/80 flex gap-2">
              <a
                href="https://www.tiktok.com/@kashifcrypt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#FE2C55] hover:bg-[#e0264b] text-white py-2.5 px-4 rounded-full font-outfit font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_14px_rgba(254,44,85,0.4)] cursor-pointer"
              >
                <span>Follow on TikTok</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.tiktok.com/@kashifcrypt"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2.5 rounded-full font-outfit font-bold text-xs flex items-center justify-center transition-colors"
              >
                Message
              </a>
            </div>
          </motion.div>


          {/* ========================================================================= */}
          {/* 2. REALISTIC INSTAGRAM PROFILE INTERFACE CARD */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#121214] border border-neutral-800 rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-[#E1306C]/40 transition-all duration-300"
          >
            {/* Top Bar matching Instagram App UI */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800/80 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-sm">
                  <FaInstagram size={16} />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-outfit font-bold text-sm text-white tracking-wide">
                      kashif_panhwer05
                    </span>
                    <span className="w-4 h-4 rounded-full bg-[#3897f0] text-white text-[10px] font-bold flex items-center justify-center">
                      ✓
                    </span>
                  </div>
                  <span className="text-[11px] text-neutral-400 font-outfit">Instagram Official</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy('https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj')}
                  className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer border border-neutral-800"
                  title="Copy Profile Link"
                >
                  {copiedLink === 'https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <a
                  href="https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white hover:opacity-90 px-3.5 py-1 rounded-full text-xs font-outfit font-extrabold flex items-center gap-1 shadow-md transition-transform hover:scale-105"
                >
                  <span>Open</span>
                  <ArrowUpRight className="w-3 h-3 text-white" />
                </a>
              </div>
            </div>

            {/* Profile Header: Avatar with Story Ring + Stats */}
            <div className="flex items-center gap-4 sm:gap-6 my-2">
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full p-[2.5px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] shadow-lg">
                  <img
                    src={kashifPhoto}
                    alt="Kashif Panhwer Instagram"
                    className="w-full h-full rounded-full object-cover object-top border-2 border-[#121214]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Stats Columns (Posts, Followers, Following) */}
              <div className="flex-1 flex items-center justify-around text-center">
                <div>
                  <span className="text-base sm:text-lg font-black font-outfit text-white block">
                    48
                  </span>
                  <span className="text-[11px] text-neutral-400 font-outfit font-medium">
                    posts
                  </span>
                </div>
                <div>
                  <span className="text-base sm:text-lg font-black font-outfit text-white block text-[#FF532A]">
                    12.8K
                  </span>
                  <span className="text-[11px] text-neutral-400 font-outfit font-medium">
                    followers
                  </span>
                </div>
                <div>
                  <span className="text-base sm:text-lg font-black font-outfit text-white block">
                    340
                  </span>
                  <span className="text-[11px] text-neutral-400 font-outfit font-medium">
                    following
                  </span>
                </div>
              </div>
            </div>

            {/* Bio Information */}
            <div className="my-3 space-y-1">
              <h4 className="text-sm font-bold font-outfit text-white flex items-center gap-1.5">
                <span>Kashif Panhwer</span>
                <span className="text-neutral-400 text-xs font-normal">| Developer & Web Designer</span>
              </h4>
              <p className="text-xs text-neutral-300 font-outfit leading-snug">
                💼 Founder & Lead Engineer at <span className="text-[#FF532A] font-semibold">Kashif Tech</span>
                <br />
                🎨 Modern Web Design & Software Engineering
                <br />
                📍 Mirpurkhas, Sindh, Pakistan
                <br />
                🔗 <a href="https://wa.me/923162563671" target="_blank" rel="noopener noreferrer" className="text-[#3897f0] hover:underline">wa.me/923162563671</a>
              </p>
            </div>

            {/* Story Highlights Circles */}
            <div className="flex items-center gap-3 overflow-x-auto py-2 my-2 scrollbar-none">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-12 h-12 rounded-full p-[1.5px] bg-neutral-700 hover:bg-[#FF532A] transition-colors flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center text-xs">
                    💻
                  </div>
                </div>
                <span className="text-[10px] font-outfit text-neutral-400">Projects</span>
              </div>

              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-12 h-12 rounded-full p-[1.5px] bg-neutral-700 hover:bg-[#FF532A] transition-colors flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center text-xs">
                    ⚡
                  </div>
                </div>
                <span className="text-[10px] font-outfit text-neutral-400">Dev Life</span>
              </div>

              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-12 h-12 rounded-full p-[1.5px] bg-neutral-700 hover:bg-[#FF532A] transition-colors flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center text-xs">
                    🎨
                  </div>
                </div>
                <span className="text-[10px] font-outfit text-neutral-400">Designs</span>
              </div>

              <div className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-12 h-12 rounded-full p-[1.5px] bg-neutral-700 hover:bg-[#FF532A] transition-colors flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center text-xs">
                    🔥
                  </div>
                </div>
                <span className="text-[10px] font-outfit text-neutral-400">Tools</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 pt-3 border-t border-neutral-800/80 flex gap-2">
              <a
                href="https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 text-white py-2.5 px-4 rounded-full font-outfit font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_14px_rgba(220,39,67,0.4)] cursor-pointer"
              >
                <span>Follow on Instagram</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2.5 rounded-full font-outfit font-bold text-xs flex items-center justify-center transition-colors"
              >
                Message
              </a>
            </div>
          </motion.div>

        </div>

        {/* ========================================================================= */}
        {/* 3. WHATSAPP FAST-CONNECT BANNER (wa.me/923162563671) */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 max-w-5xl mx-auto bg-gradient-to-r from-[#0d2a1c] via-[#121c17] to-[#0d2a1c] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 flex items-center justify-center shrink-0 shadow-lg">
              <FaWhatsapp size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <h3 className="text-lg sm:text-xl font-bold font-outfit text-white">
                  Direct WhatsApp Instant Chat
                </h3>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-neutral-400 font-outfit text-xs sm:text-sm mt-1">
                Fastest response for project inquiries, custom tool orders & collaborations: <strong className="text-emerald-400">+92 316 2563671</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => handleCopy('https://wa.me/923162563671')}
              className="px-4 py-3 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 text-xs font-outfit font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedLink === 'https://wa.me/923162563671' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Number Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Number</span>
                </>
              )}
            </button>

            <a
              href="https://wa.me/923162563671?text=Hello%20Mr%20Kashif,%20I%20saw%20your%20portfolio%20and%20want%20to%20hire%20you!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba5a] text-black font-outfit font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full flex items-center gap-2 shadow-[0_6px_20px_rgba(37,211,102,0.35)] transition-all cursor-pointer hover:scale-105"
            >
              <FaWhatsapp size={16} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 text-black" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
