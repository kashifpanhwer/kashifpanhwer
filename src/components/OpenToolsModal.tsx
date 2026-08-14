import React, { useState } from 'react';
import { 
  X, Search, ExternalLink, Copy, Check, Eye, Wrench, 
  Globe, ShieldAlert, Camera, Link2, DollarSign, Image as ImageIcon, Music, Terminal, 
  MessageSquare, Smartphone, FileText, ArrowUpRight, Code2, Sparkles, Layers,
  CheckCircle2, ChevronRight, Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ToolItem {
  id: string;
  title: string;
  category: 'Web App' | 'Security' | 'Utility' | 'Dev Tool';
  demoUrl: string;
  description: string;
  tags: string[];
  icon: 'earnings' | 'photo' | 'shortener' | 'stress' | 'cam' | 'subdomain' | 'video' | 'api' | 'phish' | 'phone' | 'cv';
  badgeText: string;
}

const TOOLS_LIST: ToolItem[] = [
  {
    id: '14',
    title: 'Free Web Hosting & Code Deployer',
    category: 'Dev Tool',
    demoUrl: '/web-hosting.html',
    description: 'Instant free web hosting & live code editor by Kashif Tech — upload HTML/CSS/JS or write code directly to deploy live websites in real time.',
    tags: ['Free Hosting', 'Code Editor', 'Live Deploy', 'Cloud'],
    icon: 'api',
    badgeText: 'Live Dev Tool',
  },
  {
    id: '13',
    title: 'Kashif AI Background Remover',
    category: 'Utility',
    demoUrl: '/bg-remover.html',
    description: 'High-precision monochrome AI background eraser — upload photos, isolate subjects seamlessly, and export transparent ultra-HD PNGs.',
    tags: ['AI Engine', 'Subject Cutout', 'HD PNG', 'Image Processing'],
    icon: 'photo',
    badgeText: 'AI Engine',
  },
  {
    id: '12',
    title: 'TikTok Video Downloader HD',
    category: 'Utility',
    demoUrl: '/tiktok-downloader.html',
    description: 'Fast video downloader without watermarks — grab high-definition TikTok reels, copy captions, and extract MP3 audio directly.',
    tags: ['HD Downloader', 'No Watermark', 'MP3 Extract', 'Media Saver'],
    icon: 'video',
    badgeText: 'Media Saver',
  },
  {
    id: '11',
    title: 'Kashif CV Maker Pro',
    category: 'Utility',
    demoUrl: '/cv-maker.html',
    description: 'Interactive resume and curriculum vitae builder with real-time preview, multiple modern layouts, and one-click PDF & JPG export.',
    tags: ['Resume Builder', 'PDF Export', 'Career Tools', 'Pro Layouts'],
    icon: 'cv',
    badgeText: 'Career Pro',
  },
  {
    id: '10',
    title: 'Mobile Phone Specs Finder',
    category: 'Utility',
    demoUrl: '/mobile-info.html',
    description: 'Real-time database search engine for mobile devices — examine CPU benchmarks, camera sensors, battery life, memory, and price specs.',
    tags: ['Specs Engine', 'Device DB', 'PWA Worker', 'Hardware Info'],
    icon: 'phone',
    badgeText: 'Hardware DB',
  },
  {
    id: '1',
    title: 'Grow Earn Hub (Earnings Portal)',
    category: 'Web App',
    demoUrl: 'https://growearnhub.vercel.app/',
    description: 'Full-stack web application designed for online task tracking, micro-earnings calculation, rewards management, and live leaderboards.',
    tags: ['React.js', 'Tailwind CSS', 'Vercel', 'Dashboard'],
    icon: 'earnings',
    badgeText: 'Web App',
  },
  {
    id: '2',
    title: 'Pro Photo Canvas Editor',
    category: 'Utility',
    demoUrl: 'https://pro-photo-edit.vercel.app/',
    description: 'In-browser graphics editing suite offering color grade adjustments, custom filters, cropping matrices, and high-res canvas exports.',
    tags: ['Canvas API', 'Photo Filter', 'React Web App'],
    icon: 'photo',
    badgeText: 'Creative Suite',
  },
  {
    id: '3',
    title: 'ShortOSX URL Shortener',
    category: 'Utility',
    demoUrl: 'https://shortosx.vercel.app/',
    description: 'High-speed link shortening and click tracking web service turning long destination URLs into clean, shareable branded links.',
    tags: ['REST API', 'Link Analytics', 'Fast Redirect'],
    icon: 'shortener',
    badgeText: 'Web Utility',
  },
  {
    id: '4',
    title: 'Network Stress & Resilience Tester',
    category: 'Security',
    demoUrl: 'https://kashif-ddos.pages.dev/',
    description: 'Cloudflare-deployed network stress benchmark utility created to evaluate server resilience, socket load limits, and packet handling.',
    tags: ['Security Bench', 'Cloudflare Pages', 'Socket Load'],
    icon: 'stress',
    badgeText: 'Cyber Defense',
  },
  {
    id: '5',
    title: 'K-Cloud Live Camera Streamer',
    category: 'Web App',
    demoUrl: 'https://k-cloud.zya.me/',
    description: 'WebRTC-powered cloud surveillance interface for real-time video monitoring, remote camera access, and secured streaming.',
    tags: ['WebRTC', 'Cloud Camera', 'Live Streaming'],
    icon: 'cam',
    badgeText: 'Cloud Cam',
  },
  {
    id: '6',
    title: 'OSINT Subdomain Recon Finder',
    category: 'Security',
    demoUrl: 'https://aura.zya.me/SUB-DOMAIN-FINDER.html',
    description: 'Cybersecurity domain enumeration tool designed to discover and analyze subdomains, DNS records, and exposed web infrastructure.',
    tags: ['OSINT', 'DNS Recon', 'Security Audit'],
    icon: 'subdomain',
    badgeText: 'Security Tool',
  },
  {
    id: '7',
    title: 'Audio Extractor & MP3 Converter',
    category: 'Utility',
    demoUrl: 'https://aura.zya.me/VIDEO-TO-MP3.html',
    description: 'Client-side media conversion utility that extracts 320kbps audio tracks directly from video clips inside the browser.',
    tags: ['Audio Processing', 'HTML5 Media', 'Converter'],
    icon: 'video',
    badgeText: 'Audio Suite',
  },
  {
    id: '8',
    title: 'REST API Debugger & Client',
    category: 'Dev Tool',
    demoUrl: 'https://aura.zya.me/API-TEST.html',
    description: 'Lightweight web API testing workbench for dispatching GET/POST/PUT requests, crafting JSON bodies, and inspecting status codes.',
    tags: ['HTTP Client', 'JSON Inspector', 'Dev Tool'],
    icon: 'api',
    badgeText: 'Developer API',
  },
  {
    id: '9',
    title: 'Social Phish Awareness Simulator',
    category: 'Security',
    demoUrl: 'https://kashif-pishing-tool.vercel.app/',
    description: 'Educational cyber demonstration platform created to help teams recognize deceptive social engineering vectors.',
    tags: ['Cyber Awareness', 'Education', 'Social Defense'],
    icon: 'phish',
    badgeText: 'Security Lab',
  },
];

interface OpenToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OpenToolsModal: React.FC<OpenToolsModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  if (!isOpen) return null;

  const categories = ['All', 'Web App', 'Security', 'Utility', 'Dev Tool'];

  const filteredTools = TOOLS_LIST.filter(tool => {
    const matchesSearch = tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getToolIcon = (icon: ToolItem['icon']) => {
    switch (icon) {
      case 'earnings': return <DollarSign className="w-5 h-5 text-white" />;
      case 'photo': return <ImageIcon className="w-5 h-5 text-white" />;
      case 'shortener': return <Link2 className="w-5 h-5 text-white" />;
      case 'stress': return <ShieldAlert className="w-5 h-5 text-white" />;
      case 'cam': return <Camera className="w-5 h-5 text-white" />;
      case 'subdomain': return <Search className="w-5 h-5 text-white" />;
      case 'video': return <Music className="w-5 h-5 text-white" />;
      case 'api': return <Terminal className="w-5 h-5 text-white" />;
      case 'phish': return <Globe className="w-5 h-5 text-white" />;
      case 'phone': return <Smartphone className="w-5 h-5 text-white" />;
      case 'cv': return <FileText className="w-5 h-5 text-white" />;
      default: return <Wrench className="w-5 h-5 text-white" />;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/90 backdrop-blur-xl">
        
        {/* Modal Container: Professional Monochromatic White & Black Architecture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 24 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#0A0A0A] border border-neutral-800 rounded-3xl w-full max-w-6xl text-white shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92vh] my-auto relative"
        >
          {/* Top Subtle Monochrome Accent Line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {/* Header Bar: Pure Black & White Contrast */}
          <div className="p-6 sm:p-8 border-b border-neutral-800/90 bg-[#0F0F0F] flex items-center justify-between gap-4 relative z-10 shrink-0">
            <div>
              <div className="inline-flex items-center gap-2 text-neutral-300 font-outfit text-xs uppercase tracking-widest font-semibold mb-2 bg-neutral-900 px-3.5 py-1 rounded-full border border-neutral-700/80">
                <Cpu className="w-3.5 h-3.5 text-white" />
                <span>Kashif Engineering Suite</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-outfit text-white tracking-tight flex items-center gap-2">
                Developer Tools & Web Applications
              </h2>
              <p className="text-neutral-400 font-outfit text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
                A high-performance collection of real-time hosting utilities, background erasers, network analyzers, and web applications built by Kashif Panhwer.
              </p>
            </div>

            {/* Clean Monochrome Close Button */}
            <motion.button
              whileHover={{ scale: 1.05, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black flex items-center justify-center transition-colors cursor-pointer shrink-0 border border-neutral-700 shadow-md"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Search & Filter Toolbar: Minimalist Black/White Tabs */}
          <div className="p-4 sm:p-6 bg-[#0B0B0B] border-b border-neutral-800/80 flex flex-col sm:flex-row gap-4 items-center justify-between shrink-0">
            
            {/* Search Input Bar */}
            <div className="relative w-full sm:w-84">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search tools, hosting, scripts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#141414] border border-neutral-800 focus:border-white rounded-full pl-11 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none transition-all font-outfit shadow-inner"
              />
            </div>

            {/* Category Filter Pills: Pure Black & White Switching with Smooth Animation */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <motion.button
                    key={cat}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs font-outfit font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-black shadow-[0_2px_12px_rgba(255,255,255,0.25)]'
                        : 'bg-[#141414] text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    {cat}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Main Bento Grid of Tools */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 bg-[#0A0A0A]">
            
            {/* Tool Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredTools.map((tool, idx) => (
                  <motion.div
                    key={tool.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    className="bg-[#121212] border border-neutral-800/90 hover:border-neutral-500 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xl group relative overflow-hidden"
                  >
                    {/* Top Highlight on Hover */}
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Card Header & Content */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-2xl bg-neutral-900 border border-neutral-700 flex items-center justify-center font-bold shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:border-white">
                          {getToolIcon(tool.icon)}
                        </div>
                        <span className="text-[11px] font-outfit font-semibold px-3 py-1 rounded-full bg-neutral-900/90 text-neutral-300 border border-neutral-800 group-hover:border-neutral-700 transition-colors">
                          {tool.badgeText}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold font-outfit text-white group-hover:text-neutral-100 transition-colors line-clamp-1 mb-2 tracking-tight">
                        {tool.title}
                      </h3>
                      <p className="text-neutral-400 font-outfit text-xs line-clamp-2 leading-relaxed mb-4">
                        {tool.description}
                      </p>
                    </div>

                    {/* Card Footer with Tags & Buttons */}
                    <div className="pt-4 border-t border-neutral-800/80">
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {tool.tags.map(t => (
                          <span key={t} className="text-[10px] font-outfit font-medium bg-[#181818] text-neutral-400 px-2.5 py-0.5 rounded-full border border-neutral-800">
                            #{t}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {/* Smooth Preview Trigger */}
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setPreviewUrl(tool.demoUrl);
                            setPreviewTitle(tool.title);
                          }}
                          className="bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-outfit font-bold py-2.5 px-3 rounded-full border border-neutral-700 flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm hover:text-white"
                        >
                          <Eye className="w-3.5 h-3.5 text-neutral-300" />
                          <span>Preview</span>
                        </motion.button>

                        {/* Direct Web Open Button: Sharp High-Contrast White Pill */}
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={tool.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white hover:bg-neutral-200 text-black text-xs font-outfit font-extrabold py-2.5 px-3 rounded-full flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_2px_12px_rgba(255,255,255,0.2)] hover:shadow-[0_4px_16px_rgba(255,255,255,0.35)]"
                        >
                          <span>Open Web</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Custom Tool Request Banner: Minimalist Monochrome Styling */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-gradient-to-r from-neutral-950 via-[#121212] to-neutral-950 border border-neutral-800 hover:border-neutral-600 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mt-6 shadow-2xl transition-colors duration-300"
            >
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-14 h-14 rounded-2xl bg-neutral-900 text-white border border-neutral-700 flex items-center justify-center shrink-0 shadow-lg">
                  <Code2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold font-outfit text-white">
                    Need a Custom Web Tool or Bespoke Architecture?
                  </h4>
                  <p className="text-neutral-400 font-outfit text-xs sm:text-sm mt-1 max-w-xl">
                    Kashif builds custom full-stack solutions, high-speed API endpoints, and private toolkits engineered to exact specifications.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://wa.me/923162563671?text=Hi%20Mr%20Kashif,%20I%20want%20to%20request%20a%20new%20custom%20web%20tool%20or%20application!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-neutral-200 text-black font-outfit font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full flex items-center gap-2 shadow-[0_4px_16px_rgba(255,255,255,0.25)] transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Custom Tool</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </motion.a>
              </div>
            </motion.div>

          </div>

          {/* Footer Bar: Monochrome Clean */}
          <div className="p-4 sm:p-5 bg-[#0F0F0F] border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400 font-outfit shrink-0">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>✦ Active Suite: {filteredTools.length} Live Tools & Web Applications</span>
            </span>
            <span className="text-neutral-500">
              Kashif Panhwer • Developer & Web Designer
            </span>
          </div>

        </motion.div>

      </div>

      {/* Embedded Live Preview Modal: Clean Black & White Frame */}
      {previewUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3 }}
            className="bg-[#0D0D0D] border border-neutral-800 rounded-3xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Browser Header Bar */}
            <div className="p-4 bg-[#141414] border-b border-neutral-800 flex items-center justify-between gap-3">
              {/* Monochrome Traffic Control Dots */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-neutral-600 inline-block" />
                <span className="w-3 h-3 rounded-full bg-neutral-700 inline-block" />
                <span className="w-3 h-3 rounded-full bg-neutral-500 inline-block" />
                <span className="text-neutral-400 font-outfit text-xs font-semibold ml-2 hidden sm:inline">
                  Sandbox Preview
                </span>
              </div>

              {/* Centered URL / Title Pill */}
              <div className="bg-neutral-900 border border-neutral-800 px-4 py-1.5 rounded-full text-xs text-white font-outfit font-medium flex items-center gap-1.5 max-w-md truncate shadow-inner">
                <Globe className="w-3.5 h-3.5 text-neutral-400" />
                <span className="truncate">{previewTitle}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-neutral-200 text-black text-xs font-outfit font-extrabold px-4 py-1.5 rounded-full flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <span>Full Screen</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
                <button
                  onClick={() => setPreviewUrl(null)}
                  className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Frame Content */}
            <div className="flex-1 bg-black relative">
              <iframe
                src={previewUrl}
                title={previewTitle}
                className="w-full h-full border-none"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
