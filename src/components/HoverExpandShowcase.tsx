import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { Sparkles } from 'lucide-react';

const kashifImages = [
  "https://i.ibb.co/4w8d6mMs/Picsart-26-04-15-19-29-14-862.jpg",
  "https://i.ibb.co/DDqqPcf2/Picsart-26-04-15-19-02-56-861.jpg",
  "https://i.ibb.co/x4KMqGM/Picsart-26-04-15-18-48-28-829.jpg",
  "https://i.ibb.co/pTxds4Z/Picsart-26-04-15-18-56-36-213.png",
  "https://i.ibb.co/Zph60Qpf/51397585-7fed-4ee8-a5dd-98ace5bde355-removalai-preview.png",
];

interface ImageCardProps {
  src: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
}

const ImageCardRow: React.FC<ImageCardProps> = ({
  src,
  index,
  centerIndex,
  scrollYProgress,
}) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.6],
    [distanceFromCenter * 40, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.75, 1]);
  const y = useTransform(
    scrollYProgress,
    [0, 0.6],
    [Math.abs(distanceFromCenter) * 20, 0]
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.6],
    [distanceFromCenter * 8, 0]
  );

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl border border-neutral-700/80 bg-neutral-900 shadow-xl shrink-0 w-28 h-40 sm:w-44 sm:h-64 cursor-pointer group"
      style={{
        x,
        scale,
        y,
        rotate,
        transformOrigin: "center",
      }}
      whileHover={{ scale: 1.08, zIndex: 30 }}
    >
      <img
        src={src}
        alt={`Mr Kashif Portrait ${index + 1}`}
        referrerPolicy="no-referrer"
        className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
      <div className="absolute bottom-2 left-2 right-2 text-[10px] font-mono font-semibold text-red-400 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-center truncate">
        # 0{index + 1}
      </div>
    </motion.div>
  );
};

export const HoverExpandShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const centerIndex = Math.floor(kashifImages.length / 2);

  return (
    <section id="visual-showcase" ref={containerRef} className="py-12 sm:py-20 px-4 max-w-7xl mx-auto w-full">
      <div className="bg-[#09090b] border border-neutral-800 rounded-3xl p-6 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-950/60 border border-red-800/60 text-red-400 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Scroll Animation</span>
          </div>
          <h2 className="font-['Bebas_Neue'] text-4xl sm:text-6xl tracking-wide uppercase text-white leading-none">
            MR KASHIF <span className="text-red-500">VISUAL GALLERY</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-sansbody">
            Scroll down to watch Mr Kashif&apos;s photo collection align smoothly into place.
          </p>
        </div>

        {/* Skiper31 Scroll Animated Image Row */}
        <div className="relative w-full flex items-center justify-center min-h-[260px] sm:min-h-[340px] py-4 overflow-x-auto scrollbar-none relative z-10">
          <div className="flex items-center justify-center gap-2 sm:gap-4 px-4">
            {kashifImages.map((src, index) => (
              <ImageCardRow
                key={index}
                src={src}
                index={index}
                centerIndex={centerIndex}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
