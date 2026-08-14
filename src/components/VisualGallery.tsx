import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Sparkles, 
  Heart, 
  Check, 
  Calendar,
  MapPin,
  Camera,
  FolderOpen,
  Folder,
  ChevronDown,
  Layers
} from 'lucide-react';
import folderIcon from '../assets/images/3d_folder_icon_1785760454329.jpg';

// The exact 4 images provided by the user
const PICSART_1 = 'https://i.ibb.co/4w8d6mMs/Picsart-26-04-15-19-29-14-862.jpg'; // Blue Puffer Jacket
const PICSART_2 = 'https://i.ibb.co/DDqqPcf2/Picsart-26-04-15-19-02-56-861.jpg'; // Traditional Shawl
const PICSART_3 = 'https://i.ibb.co/x4KMqGM/Picsart-26-04-15-18-48-28-829.jpg'; // Grey Waistcoat
const PICSART_4 = 'https://i.ibb.co/pTxds4Z/Picsart-26-04-15-18-56-36-213.png'; // Black Jacket Street

export interface GalleryImage {
  id: string;
  title: string;
  src: string;
  location: string;
  date: string;
  likes: number;
  description: string;
  tags: string[];
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'img-1',
    title: 'Blue Puffer Jacket Style',
    src: PICSART_1,
    location: 'Digital Studio Edit',
    date: 'April 2026',
    likes: 740,
    description: 'Stylish blue puffer jacket outdoor portrait with background blur retouching.',
    tags: ['Fashion', 'Winter Jacket', 'Portrait']
  },
  {
    id: 'img-2',
    title: 'Traditional Shawl Outdoor',
    src: PICSART_2,
    location: 'Digital Studio Edit',
    date: 'April 2026',
    likes: 810,
    description: 'Classic white kameez with grey draped shawl portrait.',
    tags: ['Traditional', 'Shawl', 'Outdoor']
  },
  {
    id: 'img-3',
    title: 'Grey Waistcoat Portrait',
    src: PICSART_3,
    location: 'Digital Studio Edit',
    date: 'April 2026',
    likes: 680,
    description: 'Elegant grey waistcoat over traditional attire with studio depth effect.',
    tags: ['Waistcoat', 'Style', 'Portrait']
  },
  {
    id: 'img-4',
    title: 'Night Street Black Puffer',
    src: PICSART_4,
    location: 'Digital Studio Edit',
    date: 'April 2026',
    likes: 920,
    description: 'Aesthetic street background portrait wearing black puffer jacket.',
    tags: ['Night Street', 'Puffer', 'Aesthetic']
  }
];

export const VisualGallery: React.FC = () => {
  const [isFolderOpen, setIsFolderOpen] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [likedImages, setLikedImages] = useState<Record<string, boolean>>({});
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleOpenLightbox = (id: string) => {
    const idx = GALLERY_IMAGES.findIndex(img => img.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handleNextLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length);
    }
  };

  const handlePrevLightbox = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  };

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLikedImages(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDownload = (imgUrl: string, title: string) => {
    const link = document.createElement('a');
    link.href = imgUrl;
    link.download = `kashif_visual_${title.toLowerCase().replace(/\s+/g, '_')}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const toggleFolder = () => {
    setIsFolderOpen(prev => !prev);
  };

  const currentLightboxImg = lightboxIndex !== null ? GALLERY_IMAGES[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-12 sm:py-16 px-4 max-w-7xl mx-auto w-full scroll-mt-24">
      
      {/* Sleek Black Card Container matching reference screenshot exactly */}
      <div className="bg-[#050507] border border-neutral-800/90 rounded-3xl p-6 sm:p-10 shadow-2xl text-white relative overflow-hidden">
        
        {/* Subtle Background Glow Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-600/5 rounded-full blur-3xl pointer-events-none" />

        {/* HEADER SECTION MATCHING REFERENCE SCREENSHOT EXACTLY */}
        <div className="mb-8 sm:mb-10 space-y-3 relative z-10">
          
          {/* Accent Red Line Bar on Top Left */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-1 bg-red-600 rounded-full shrink-0" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Creative Visuals Showcase
            </span>
          </div>

          {/* Huge Condensed Display Title: VISUALS GALLERY */}
          <div>
            <h2 className="font-['Bebas_Neue'] text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-white font-normal leading-[0.85]">
              VISUALS<br />
              <span className="text-white">GALLERY</span>
            </h2>
          </div>

        </div>

        {/* INTERACTIVE 3D FOLDER CARD & ANIMATED OPENING CONTROLLER */}
        <div className="mb-10 relative z-10 max-w-2xl mx-auto">
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={toggleFolder}
            className="group relative bg-gradient-to-r from-neutral-900 via-[#120f18] to-neutral-900 border border-neutral-700/80 hover:border-red-500/80 rounded-3xl p-5 sm:p-6 shadow-2xl cursor-pointer overflow-hidden transition-all duration-300"
          >
            {/* Folder Card Glow */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-red-500/20 rounded-full blur-2xl group-hover:bg-red-500/35 transition-all pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
              
              {/* 3D Glowing Folder Asset Image */}
              <div className="relative shrink-0 w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center">
                <motion.div
                  animate={isFolderOpen ? { rotateY: [0, -15, 0], scale: [1, 1.08, 1] } : { scale: 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="relative w-full h-full"
                >
                  <img
                    src={folderIcon}
                    alt="3D Photo Gallery Vault Folder"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-[0_15px_20px_rgba(239,68,68,0.3)] transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Glowing Pulse Ring around Folder */}
                  <span className="absolute -inset-1 rounded-full bg-red-500/20 animate-ping pointer-events-none" />
                </motion.div>
                
                <span className="absolute bottom-0 right-0 bg-red-600 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shadow-lg border border-red-400">
                  {GALLERY_IMAGES.length} Photos
                </span>
              </div>

              {/* Text & Folder Controls */}
              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-700/60 text-red-400 text-xs font-mono font-bold">
                  {isFolderOpen ? <FolderOpen className="w-3.5 h-3.5 text-red-400" /> : <Folder className="w-3.5 h-3.5 text-red-400" />}
                  <span>{isFolderOpen ? 'Folder Opened • Showing Gallery' : 'Folder Locked • Click to Open'}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-sansbody text-white flex items-center justify-center sm:justify-start gap-2">
                  <span>Kashif&apos;s 3D Photo Vault</span>
                  <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 font-sansbody leading-relaxed">
                  Click on this 3D Folder to {isFolderOpen ? 'close' : 'open & expand'} all high-definition PicsArt photo edits with smooth entrance animations!
                </p>

                <div className="pt-2 flex items-center justify-center sm:justify-start gap-3">
                  <span className="text-xs font-mono font-bold text-red-400 group-hover:text-red-300 transition-colors flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    <span>{isFolderOpen ? 'Click to Collapse Folder' : 'Click to Open Folder'}</span>
                    <motion.span
                      animate={{ y: isFolderOpen ? [0, -3, 0] : [0, 3, 0] }}
                      transition={{ repeat: Infinity, duration: 1.2 }}
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isFolderOpen ? 'rotate-180' : ''}`} />
                    </motion.span>
                  </span>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

        {/* FEATURED CREATIVE POSTER CARD (MATCHES USER REFERENCE SCREENSHOT) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 relative z-10 max-w-md sm:max-w-lg mx-auto"
        >
          {/* Outer Warm Beige / Taupe Poster Frame */}
          <div className="relative w-full aspect-[2/3] max-h-[640px] bg-[#d3c2b2] rounded-3xl p-6 sm:p-8 flex items-center justify-center overflow-hidden shadow-2xl border border-[#c4b2a1]">
            
            {/* Top-Left Dark Splatter Dots */}
            <div className="absolute top-4 left-6 w-3 h-3 rounded-full bg-[#42322a]" />
            <div className="absolute top-12 left-2 w-2 h-2 rounded-full bg-[#42322a]" />
            <div className="absolute top-2 left-16 w-2.5 h-2.5 rounded-full bg-[#42322a]" />
            <div className="absolute top-16 left-32 w-2 h-2 rounded-full bg-[#42322a]" />

            {/* Inner Slate Grey Rectangle Frame */}
            <div className="w-[82%] h-[82%] bg-[#7c8285] rounded-lg shadow-inner relative overflow-hidden" />

            {/* Top Left Organic Dark Brown Badge with "Kashif" */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="absolute top-6 left-4 sm:top-8 sm:left-6 z-20"
            >
              <div className="relative bg-[#42322a] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-[2.5rem] shadow-xl border border-[#524036] flex items-center justify-center rotate-[-4deg]">
                {/* Organic Splatter Bubbles on Badge */}
                <div className="absolute -top-1 -right-2 w-3 h-3 rounded-full bg-[#42322a]" />
                <div className="absolute -bottom-2 -left-1 w-2.5 h-2.5 rounded-full bg-[#42322a]" />
                <div className="absolute top-1/2 -right-3 w-2 h-2 rounded-full bg-[#42322a]" />
                
                <span className="font-sansbody font-black text-2xl sm:text-4xl text-white tracking-wide drop-shadow-sm">
                  Kashif
                </span>
              </div>
            </motion.div>

            {/* Center Kashif Cutout Portrait Image */}
            <div className="absolute inset-0 flex items-end justify-center z-10 pointer-events-none pb-2 sm:pb-4">
              <img
                src="https://i.ibb.co/Zph60Qpf/51397585-7fed-4ee8-a5dd-98ace5bde355-removalai-preview.png"
                alt="Kashif Creative Portrait"
                referrerPolicy="no-referrer"
                className="w-[90%] sm:w-[85%] h-auto max-h-[92%] object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            {/* Bottom Ribbon / Banner with "Creative" Cursive Text */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute bottom-6 sm:bottom-8 z-20 w-[80%] max-w-[280px]"
            >
              <div className="relative bg-[#a58d7c] text-[#2c1e17] px-6 py-2 sm:py-2.5 shadow-lg border border-[#b8a08f]/80 rounded-md flex items-center justify-center">
                {/* Left & Right Ribbon Cut-outs */}
                <div className="absolute -left-2 top-0 bottom-0 w-3 bg-[#a58d7c] clip-path-ribbon-left" />
                <div className="absolute -right-2 top-0 bottom-0 w-3 bg-[#a58d7c] clip-path-ribbon-right" />
                
                <span className="font-['Great_Vibes'] text-3xl sm:text-4xl font-normal text-[#2a1d18] tracking-wider leading-none select-none">
                  Creative
                </span>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* EXPANDABLE ANIMATED PHOTO GALLERY GRID (TOGGLED BY 3D FOLDER) */}
        <AnimatePresence>
          {isFolderOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-3.5 sm:gap-6 relative z-10 max-w-5xl mx-auto pt-2">
                {GALLERY_IMAGES.map((img, idx) => (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, y: 30, scale: 0.8, rotate: idx % 2 === 0 ? -2 : 2 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    onClick={() => handleOpenLightbox(img.id)}
                    className="bg-neutral-900 border border-neutral-800/90 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-red-500/70 transition-all cursor-pointer group relative flex flex-col"
                  >
                    {/* Image Container */}
                    <div className="relative w-full aspect-[3/4] bg-neutral-950 overflow-hidden">
                      <img
                        src={img.src}
                        alt={`Mr Kashif Panhwer - ${img.title} Visual Portrait Collection in Sindh`}
                        itemProp="image"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Overlay Gradient on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4 text-white">
                        
                        {/* Like Button Top Right */}
                        <div className="flex items-center justify-end">
                          <button
                            onClick={(e) => toggleLike(img.id, e)}
                            className={`p-1.5 sm:p-2 rounded-full backdrop-blur-md border transition-all ${
                              likedImages[img.id]
                                ? 'bg-red-600 border-red-500 text-white'
                                : 'bg-black/50 border-white/20 text-white hover:bg-black/80'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${likedImages[img.id] ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        {/* Bottom Title & Action */}
                        <div className="space-y-1">
                          <h3 className="text-xs sm:text-sm font-bold text-white leading-tight font-sansbody drop-shadow-md">
                            {img.title}
                          </h3>
                          <p className="text-[10px] text-neutral-300 font-mono flex items-center gap-1">
                            <Maximize2 className="w-3 h-3 text-red-400" /> Click to View Fullscreen
                          </p>
                        </div>

                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* LIGHTBOX POPUP MODAL FOR FULLSCREEN IMAGE VIEW */}
      <AnimatePresence>
        {currentLightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            {/* Modal Container */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Navigation Arrows */}
              <button
                onClick={handlePrevLightbox}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNextLightbox}
                className="absolute right-16 lg:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Image Display Area */}
              <div className="relative flex-1 bg-black flex items-center justify-center p-2 sm:p-6 min-h-[300px] lg:min-h-[500px]">
                <img
                  src={currentLightboxImg.src}
                  alt={`Mr Kashif Panhwer - ${currentLightboxImg.title} High Quality Photo`}
                  itemProp="image"
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl"
                />
              </div>

              {/* Right/Bottom Meta Sidebar */}
              <div className="w-full lg:w-80 bg-neutral-900 p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-neutral-800 text-white">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold font-sansbody text-white leading-snug">
                    {currentLightboxImg.title}
                  </h3>

                  <p className="text-xs text-neutral-400 font-sansbody leading-relaxed">
                    {currentLightboxImg.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-neutral-800 text-xs text-neutral-300 font-mono">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-red-500" />
                      <span>{currentLightboxImg.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-neutral-400" />
                      <span>{currentLightboxImg.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-cyan-400" />
                      <span>PicsArt Creative Render</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {currentLightboxImg.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] bg-neutral-800 text-neutral-300 px-2.5 py-1 rounded-md font-mono border border-neutral-700">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Controls */}
                <div className="pt-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => toggleLike(currentLightboxImg.id, e)}
                      className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                        likedImages[currentLightboxImg.id]
                          ? 'bg-red-600 border-red-500 text-white'
                          : 'bg-neutral-800 border-neutral-700 text-neutral-200 hover:bg-neutral-700'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedImages[currentLightboxImg.id] ? 'fill-current' : ''}`} />
                      <span>{likedImages[currentLightboxImg.id] ? 'Liked!' : 'Like Photo'}</span>
                    </button>

                    <button
                      onClick={() => handleDownload(currentLightboxImg.src, currentLightboxImg.title)}
                      className="py-3 px-4 rounded-xl bg-white hover:bg-neutral-200 text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      title="Download HD Photo"
                    >
                      {downloadSuccess ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Saved!</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[10px] text-center text-neutral-500 font-mono">
                    Image {lightboxIndex! + 1} of {GALLERY_IMAGES.length}
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

