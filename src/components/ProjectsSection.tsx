import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Sparkles, DollarSign, Image, Link2, ArrowUpRight, Monitor, Eye, X, Globe, ShieldAlert, Camera, Search, Music, Terminal, ShieldCheck, Wrench, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectStatsWidget } from './ProjectStatsWidget';
import { OpenToolsModal } from './OpenToolsModal';

interface Project {
  title: string;
  category: string;
  demoUrl: string;
  description: string;
  tags: string[];
  icon: 'earnings' | 'photo' | 'shortener' | 'stress' | 'cam' | 'subdomain' | 'video' | 'api' | 'phish';
  features: string[];
  badgeText: string;
  gradientBg: string;
}

export const ProjectsSection: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [previewingUrl, setPreviewingUrl] = useState<string | null>(null);
  const [previewingTitle, setPreviewingTitle] = useState<string>('');
  const [isToolsModalOpen, setIsToolsModalOpen] = useState(false);

  const projects: Project[] = [
    {
      title: 'FREE WEB HOSTING (Cyber Deployer)',
      category: 'Web Tool & Developer Hosting',
      demoUrl: '/web-hosting.html',
      description: 'Free cyber-themed web hosting platform & live code editor. Drag-and-drop HTML/CSS/JS files or write code manually to launch websites instantly.',
      tags: ['Free Hosting', 'HTML/CSS/JS', 'Code Editor', 'Cyber Tool'],
      icon: 'api',
      badgeText: 'Live Cyber Tool',
      gradientBg: 'from-cyan-500/10 via-blue-500/5 to-transparent',
      features: [
        'Instant HTML/CSS/JS site deployment',
        'Built-in tabbed live code editor',
        'Drag & drop multi-file uploader',
        'Hosted preview links with view portal'
      ]
    },
    {
      title: 'Online Earnings Web (Grow Earn Hub)',
      category: 'Earning Platform & Web App',
      demoUrl: 'https://growearnhub.vercel.app/',
      description: 'A comprehensive web platform designed for online earnings, task tracking, rewards hub management, and user dashboards.',
      tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'Vercel'],
      icon: 'earnings',
      badgeText: 'Live Web App',
      gradientBg: 'from-amber-500/10 via-red-500/5 to-transparent',
      features: [
        'User earning dashboard & task workflow',
        'Responsive layout for mobile & desktop',
        'Fast page loads and interactive features',
        'Secure external links & payout hubs'
      ]
    },
    {
      title: 'Pro Photo Editing App',
      category: 'Web Tool & Image Editor',
      demoUrl: 'https://pro-photo-edit.vercel.app/',
      description: 'A feature-rich browser photo editor enabling real-time image adjustments, custom filters, cropping, effects, and instant HD downloads.',
      tags: ['React.js', 'Canvas API', 'CSS3', 'JavaScript'],
      icon: 'photo',
      badgeText: 'Live Web Tool',
      gradientBg: 'from-blue-500/10 via-purple-500/5 to-transparent',
      features: [
        'Real-time image filter adjustments',
        'Crop, rotate, and color balance controls',
        'Fast client-side canvas processing',
        'One-click high-resolution image export'
      ]
    },
    {
      title: 'ShortOSX - Short URL Creator',
      category: 'Utility & Link Shortener',
      demoUrl: 'https://shortosx.vercel.app/',
      description: 'A fast, sleek URL shortening web app to turn long links into clean, shareable short URLs with instant copying and click tracking.',
      tags: ['JavaScript', 'HTML5/CSS3', 'REST API', 'Vercel'],
      icon: 'shortener',
      badgeText: 'Live Utility App',
      gradientBg: 'from-emerald-500/10 via-teal-500/5 to-transparent',
      features: [
        'Instant short link generation',
        'One-tap copy to clipboard',
        'Clean minimalist user interface',
        'QR code generation & share options'
      ]
    },
    {
      title: 'Web Stress Tester',
      category: 'Security & Network Tool',
      demoUrl: 'https://kashif-ddos.pages.dev/',
      description: 'A high-performance web stress testing utility built to evaluate server resilience, traffic load capacity, and network request handling.',
      tags: ['Security', 'Cloudflare Pages', 'WebSockets', 'Network Test'],
      icon: 'stress',
      badgeText: 'Live Security Tool',
      gradientBg: 'from-red-500/10 via-orange-500/5 to-transparent',
      features: [
        'HTTP & socket stress load testing',
        'Real-time traffic & response graphs',
        'Server resilience monitoring',
        'Configurable thread count & payloads'
      ]
    },
    {
      title: 'K - CLOUD CAM PRO',
      category: 'Cloud Surveillance & Live Cam',
      demoUrl: 'https://k-cloud.zya.me/',
      description: 'An advanced web-based cloud camera surveillance platform for live video streaming, remote monitoring, and cloud storage feeds.',
      tags: ['WebRTC', 'Cloud Streaming', 'Media API', 'Security'],
      icon: 'cam',
      badgeText: 'Live Cloud App',
      gradientBg: 'from-cyan-500/10 via-blue-500/5 to-transparent',
      features: [
        'Live video stream transmission',
        'Remote multi-device cloud feeds',
        'Low-latency WebRTC stream integration',
        'Snapshot capture & cloud access'
      ]
    },
    {
      title: 'Sub Domain Finder',
      category: 'Cyber Intelligence & Recon',
      demoUrl: 'https://aura.zya.me/SUB-DOMAIN-FINDER.html',
      description: 'A powerful OSINT web reconnaissance tool designed to discover, enumerate, and analyze domain subdomains for web security analysis.',
      tags: ['OSINT', 'DNS Enumeration', 'Cyber Security', 'Web Scanner'],
      icon: 'subdomain',
      badgeText: 'Live Recon Tool',
      gradientBg: 'from-purple-500/10 via-indigo-500/5 to-transparent',
      features: [
        'Automated DNS subdomain enumeration',
        'HTTP status code checking',
        'Fast parallel target domain lookup',
        'Clean exportable security logs'
      ]
    },
    {
      title: 'Video to MP3 Converter',
      category: 'Media Converter & Audio Utility',
      demoUrl: 'https://aura.zya.me/VIDEO-TO-MP3.html',
      description: 'A browser-based media conversion utility that extracts high-quality MP3 audio streams directly from video files in seconds.',
      tags: ['Audio Processing', 'Media API', 'HTML5', 'Converter'],
      icon: 'video',
      badgeText: 'Live Media Utility',
      gradientBg: 'from-violet-500/10 via-pink-500/5 to-transparent',
      features: [
        'High-bitrate MP3 audio extraction',
        'Fast client-side file processing',
        'Drag & drop video upload',
        'One-click instant audio download'
      ]
    },
    {
      title: 'API Tester',
      category: 'Developer Tool & REST Client',
      demoUrl: 'https://aura.zya.me/API-TEST.html',
      description: 'An interactive web API client for making REST HTTP requests, inspecting JSON payloads, editing headers, and debugging endpoints.',
      tags: ['REST API', 'JSON Parser', 'HTTP Client', 'Dev Tool'],
      icon: 'api',
      badgeText: 'Live Dev Tool',
      gradientBg: 'from-amber-500/10 via-emerald-500/5 to-transparent',
      features: [
        'GET, POST, PUT, DELETE request builder',
        'Custom header & query parameter manager',
        'Formatted JSON response syntax viewer',
        'Status code & execution timing logs'
      ]
    },
    {
      title: 'Social Media Phish (Educational)',
      category: 'Cyber Security Lab & Demo',
      demoUrl: 'https://kashif-pishing-tool.vercel.app/',
      description: 'An educational security awareness demonstration platform created to educate users on social engineering detection and defense.',
      tags: ['Educational Security', 'Cyber Defense', 'Vercel', 'Awareness Lab'],
      icon: 'phish',
      badgeText: 'Educational Lab',
      gradientBg: 'from-rose-500/10 via-neutral-500/5 to-transparent',
      features: [
        'Social engineering attack vector demo',
        'Interactive security awareness training',
        'Credential safety & 2FA protection guide',
        'Built strictly for ethical educational use'
      ]
    }
  ];

  const handleCopyLink = (url: string, index: number) => {
    navigator.clipboard.writeText(url);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const getProjectIcon = (iconType: Project['icon']) => {
    switch (iconType) {
      case 'earnings': return <DollarSign className="w-5 h-5" />;
      case 'photo': return <Image className="w-5 h-5" />;
      case 'shortener': return <Link2 className="w-5 h-5" />;
      case 'stress': return <ShieldAlert className="w-5 h-5" />;
      case 'cam': return <Camera className="w-5 h-5" />;
      case 'subdomain': return <Search className="w-5 h-5" />;
      case 'video': return <Music className="w-5 h-5" />;
      case 'api': return <Terminal className="w-5 h-5" />;
      case 'phish': return <ShieldCheck className="w-5 h-5" />;
      default: return <Globe className="w-5 h-5" />;
    }
  };

  return (
    <section id="projects" className="py-16 md:py-24 px-4 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-red-100/80 border border-red-300 text-red-700 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Featured Deployed Work</span>
        </div>
        <h2 className="font-serifheading text-3xl sm:text-4xl lg:text-5xl font-normal text-neutral-900 tracking-tight">
          Live Interactive Projects
        </h2>
        <p className="text-neutral-600 text-sm sm:text-base max-w-2xl mt-3 font-sansbody">
          Explore my real-world web applications hosted live on Vercel. Click "Interactive Preview" to test them directly in your browser or open the live site.
        </p>
      </motion.div>

      {/* Project Growth & Analytics Widget */}
      <ProjectStatsWidget />

      {/* LARGE EYE-CATCHING "OPEN TOOLS" HERO BANNER */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full bg-gradient-to-r from-[#121214] via-[#1a1a1e] to-[#121214] border-2 border-rose-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl mb-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-rose-500 transition-colors"
      >
        {/* Glow background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 z-10 text-left">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform">
            <Wrench className="w-8 h-8 sm:w-10 sm:h-10 text-rose-400" />
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-widest font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ALL-IN-ONE WEB TOOLS CATALOG</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-sansbody text-white tracking-tight">
              OPEN ALL TOOLS & WEB APPS
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1 max-w-xl">
              Access all 9+ live interactive web utilities, OSINT scanners, image editors, and dev tools in full screen with search & instant live preview.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsToolsModalOpen(true)}
          className="bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-xl hover:shadow-rose-600/30 flex items-center gap-3 transition-all cursor-pointer shrink-0 hover:scale-105 active:scale-95 z-10 w-full sm:w-auto justify-center"
        >
          <Wrench className="w-5 h-5 text-rose-200" />
          <span>⚡ OPEN TOOLS PORTAL</span>
        </button>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="bg-white border border-neutral-200/90 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:border-red-400 relative"
          >
            {/* Top Mockup Header Bar */}
            <div className="bg-[#121212] p-4 text-white flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono text-emerald-400 font-medium">Online</span>
                  <span className="text-[11px] font-mono text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded-full ml-1">
                    {project.badgeText}
                  </span>
                </div>
              </div>

              {/* URL Address Bar Simulation */}
              <div className="bg-neutral-800/80 border border-neutral-700/60 rounded-xl px-3 py-1.5 flex items-center justify-between text-xs text-neutral-300 font-mono">
                <div className="flex items-center gap-2 truncate">
                  <Globe className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="truncate text-neutral-300">{project.demoUrl.replace('https://', '')}</span>
                </div>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-white shrink-0 ml-2"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Title & Icon Header */}
              <div className="flex items-start gap-3 pt-1">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-500 border border-red-500/30 flex items-center justify-center shrink-0">
                  {getProjectIcon(project.icon)}
                </div>
                <div>
                  <h3 className="font-bold text-base text-white group-hover:text-red-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-neutral-400 font-sansbody">
                    {project.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Body Content */}
            <div className={`p-6 flex-1 flex flex-col justify-between bg-gradient-to-b ${project.gradientBg}`}>
              <div>
                <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed mb-4 font-sansbody">
                  {project.description}
                </p>

                {/* Features List */}
                <div className="bg-white/80 border border-neutral-200/80 rounded-2xl p-3.5 mb-5 shadow-2xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-2 font-mono">
                    Key Highlights
                  </span>
                  <ul className="space-y-1.5 text-xs text-neutral-800 font-sansbody">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2 border-t border-neutral-200/80">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setPreviewingUrl(project.demoUrl);
                      setPreviewingTitle(project.title);
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Interactive Preview</span>
                  </button>

                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-neutral-900 hover:bg-black text-white p-2.5 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0"
                    title="Open live site"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex items-center justify-between text-xs text-neutral-500 pt-1">
                  <button
                    onClick={() => handleCopyLink(project.demoUrl, idx)}
                    className="flex items-center gap-1 hover:text-neutral-900 transition-colors cursor-pointer"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-medium">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Vercel URL</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1 justify-end">
                    {project.tags.slice(0, 2).map((t, tIdx) => (
                      <span key={tIdx} className="bg-neutral-100 text-neutral-600 text-[10px] px-2 py-0.5 rounded-md font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        ))}
      </div>

      {/* Embedded Live Preview Modal */}
      {previewingUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-[#181818] p-4 flex items-center justify-between border-b border-neutral-800 text-white">
              <div className="flex items-center gap-3">
                <Monitor className="w-5 h-5 text-red-500" />
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-white line-clamp-1">{previewingTitle}</h3>
                  <p className="text-xs text-neutral-400 font-mono line-clamp-1">{previewingUrl}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-neutral-800 hover:bg-neutral-700 text-xs text-neutral-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5 font-medium transition-colors cursor-pointer"
                >
                  <span>Open New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setPreviewingUrl(null)}
                  className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-white relative">
              <iframe
                src={previewingUrl}
                title={`Preview of ${previewingTitle}`}
                className="w-full h-full border-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* OPEN TOOLS FULL CATALOG MODAL */}
      <OpenToolsModal 
        isOpen={isToolsModalOpen} 
        onClose={() => setIsToolsModalOpen(false)} 
      />
    </section>
  );
};

