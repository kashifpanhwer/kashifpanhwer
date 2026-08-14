import React from 'react';
import { motion } from 'motion/react';

// HIGH-VISIBILITY, CRYSTAL-CLEAR TECH BADGES

// 1. TypeScript (TS)
const TsBadge = () => (
  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#3178c6] text-white font-sans font-extrabold text-xs sm:text-sm flex items-end justify-end pr-1 pb-1 shadow-md select-none">
    TS
  </div>
);

// 2. Tailwind CSS
const TailwindBadge = () => (
  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#06b6d4]" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
  </svg>
);

// 3. React
const ReactBadge = () => (
  <svg className="w-8 h-8 sm:w-9 sm:h-9 text-[#61dafb] animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
    <ellipse cx="50" cy="50" rx="42" ry="15" />
    <ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(60 50 50)" />
    <ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(120 50 50)" />
    <circle cx="50" cy="50" r="7" fill="currentColor" />
  </svg>
);

// 4. Next.js - Robust high-contrast SVG
const NextBadge = () => (
  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black text-white flex items-center justify-center font-bold shadow-md p-1.5">
    <svg className="w-full h-full text-white" viewBox="0 0 128 128" fill="currentColor">
      <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64 64-28.7 64-64S99.3 0 64 0zm20.8 91.5L47.9 42.6V38h11.2v3.7h-5.2v43.2l34.4 46.1c-7.2 2.8-15 4.3-23.1 4.3-34.1 0-61.7-27.6-61.7-61.7S31.1 2.3 65.2 2.3 126.9 29.9 126.9 64c0 10.1-2.4 19.6-6.8 28.1l-15.3-20.6v-33.5h5.2V34.3H98.8v3.7h5.2v38.9l-19.2 14.6z" />
    </svg>
  </div>
);

// 5. HTML5
const Html5Badge = () => (
  <div className="w-7 h-8 sm:w-8 sm:h-9 bg-[#e34f26] rounded-md text-white flex flex-col items-center justify-center font-black text-xs sm:text-sm shadow-md">
    <span className="font-mono text-white text-xs sm:text-sm font-black">5</span>
  </div>
);

// 6. JavaScript (JS)
const JsBadge = () => (
  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#f7df1e] text-black font-sans font-black text-xs sm:text-sm flex items-end justify-end pr-1 pb-1 shadow-md select-none">
    JS
  </div>
);

// 7. CSS3
const CssBadge = () => (
  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#1572b6] rounded-md text-white flex items-center justify-center font-black text-[10px] sm:text-xs tracking-tighter shadow-md font-sans">
    CSS
  </div>
);

// 8. Node.js
const NodeBadge = () => (
  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#339933] text-white flex items-center justify-center font-extrabold text-[11px] sm:text-xs tracking-tighter shadow-md font-sans">
    <svg className="w-5 h-5 mr-0.5 text-white fill-current" viewBox="0 0 24 24">
      <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm0 2.2l7.8 4.3v7l-7.8 4.3-7.8-4.3v-7L12 4.2z" />
    </svg>
    JS
  </div>
);

// 9. Express
const ExpressBadge = () => (
  <span className="font-sans font-medium tracking-tight text-neutral-900 text-lg sm:text-2xl select-none">
    ex
  </span>
);

interface TechItem {
  id: string;
  name: string;
  node: React.ReactNode;
  angleDeg: number;
}

const ITEMS: TechItem[] = [
  { id: 'ts', name: 'TypeScript', node: <TsBadge />, angleDeg: 270 },       // Top
  { id: 'tailwind', name: 'Tailwind CSS', node: <TailwindBadge />, angleDeg: 310 }, 
  { id: 'react', name: 'React', node: <ReactBadge />, angleDeg: 350 },      
  { id: 'next', name: 'Next.js', node: <NextBadge />, angleDeg: 35 },        
  { id: 'html', name: 'HTML5', node: <Html5Badge />, angleDeg: 75 },         
  { id: 'js', name: 'JavaScript', node: <JsBadge />, angleDeg: 120 },       
  { id: 'css', name: 'CSS3', node: <CssBadge />, angleDeg: 165 },           
  { id: 'node', name: 'Node.js', node: <NodeBadge />, angleDeg: 205 },       
  { id: 'express', name: 'Express', node: <ExpressBadge />, angleDeg: 238 }, 
];

// Burst Rays for outgoing compiling particles
const PARTICLE_RAYS = [0, 40, 80, 120, 160, 200, 240, 280, 320];

export const OrbitalTechStack: React.FC = () => {
  return (
    <div className="w-full py-8 sm:py-12 bg-[#121212] rounded-3xl border border-neutral-800/90 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden select-none">
      
      {/* Dark Ambient Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-r from-rose-500/10 via-red-500/10 to-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] md:w-[460px] md:h-[460px] flex items-center justify-center">
        
        {/* Inner Solid Circle Line */}
        <div className="absolute w-[180px] h-[180px] sm:w-[250px] sm:h-[250px] md:w-[280px] md:h-[280px] rounded-full border border-neutral-800/90 pointer-events-none" />

        {/* Outer Dashed Orbit Line */}
        <div className="absolute w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] rounded-full border border-dashed border-neutral-700/60 pointer-events-none" />

        {/* OUTWARD PARTICLES BURSTING FROM COMPILING CORE ("Particul nikal kr ayw") */}
        {PARTICLE_RAYS.map((angle, idx) => (
          <motion.div
            key={`particle-ray-${idx}`}
            initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0.8, 0],
              scale: [0.3, 1, 1.2, 0.4],
              x: [
                0,
                Math.cos((angle * Math.PI) / 180) * 110,
                Math.cos((angle * Math.PI) / 180) * 160
              ],
              y: [
                0,
                Math.sin((angle * Math.PI) / 180) * 110,
                Math.sin((angle * Math.PI) / 180) * 160
              ],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: idx * 0.22,
              ease: "easeOut"
            }}
            className="absolute z-10 w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_12px_#f43f5e] pointer-events-none"
          />
        ))}

        {/* ORBITAL GLOWING PARTICLES MOVING ALONG TRACK */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] rounded-full pointer-events-none z-10"
        >
          <div className="absolute top-8 right-16 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          <div className="absolute bottom-12 left-16 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
          <div className="absolute top-1/2 right-2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
          <div className="absolute bottom-8 right-20 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        </motion.div>

        {/* Center Core Circle - COMPILING PROJECT */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="relative z-20 w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[170px] md:h-[170px] rounded-full bg-[#f2f4f8] border border-white/90 shadow-[0_0_35px_rgba(255,255,255,0.12)] flex flex-col items-center justify-center text-center p-3 group cursor-pointer"
        >
          {/* Pulsing Pink Radial Aura Glow */}
          <div className="absolute inset-1.5 rounded-full bg-gradient-to-br from-rose-500/20 via-red-500/10 to-transparent pointer-events-none animate-pulse" />

          {/* Red/Pink </> Code Icon */}
          <div className="relative mb-1.5 font-mono font-bold text-2xl sm:text-3xl md:text-4xl text-[#ff5a60] tracking-tighter flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            &lt;/&gt;
          </div>

          {/* Core Text */}
          <span className="font-mono font-bold text-[9px] sm:text-[10px] md:text-[11px] text-[#2c3545] uppercase tracking-widest leading-tight select-none">
            COMPILING<br />PROJECT
          </span>
        </motion.div>

        {/* Orbiting White Squircle Cards - Scaled safely inside container */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
        >
          {ITEMS.map((item) => (
            <div
              key={item.id}
              className="absolute pointer-events-auto"
              style={{
                transform: `rotate(${item.angleDeg}deg) translate(clamp(115px, 28vw, 175px)) rotate(-${item.angleDeg}deg)`
              }}
            >
              {/* Counter-rotate each card so it stays upright */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                whileHover={{ scale: 1.25, shadow: "0 15px 30px rgba(0,0,0,0.5)" }}
                className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-[#ffffff] border border-white/90 shadow-[0_8px_20px_rgba(0,0,0,0.4)] flex items-center justify-center cursor-pointer transition-all duration-300"
                title={item.name}
              >
                {item.node}
              </motion.div>
            </div>
          ))}
        </motion.div>

      </div>

    </div>
  );
};
