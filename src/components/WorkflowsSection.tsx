import React, { useState } from 'react';
import { Play, CheckCircle2, ShieldAlert, Sparkles, X } from 'lucide-react';
import featureBlurredFace from '../assets/images/feature_blurred_face_1785162435996.jpg';

interface WorkflowsSectionProps {
  onOpenGetStarted: () => void;
}

export const WorkflowsSection: React.FC<WorkflowsSectionProps> = ({ onOpenGetStarted }) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section id="features" className="py-20 md:py-28 px-4 max-w-7xl mx-auto">
      
      {/* Header Container */}
      <div className="flex flex-col gap-6">
        
        {/* Top Tag Badge */}
        <div>
          <span className="inline-block bg-[#fce8eb] border border-[#f8b4be] text-[#c51d38] text-[11px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider">
            Built for the future of work
          </span>
        </div>

        {/* Two-Column Title & Description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7">
            <h2 className="font-serifheading text-4xl sm:text-5xl lg:text-6xl font-normal text-neutral-900 leading-[1.15]">
              Transform clinical workflows with secure AI.
            </h2>
          </div>
          <div className="md:col-span-5 md:pt-3">
            <p className="text-neutral-600 text-sm md:text-base leading-relaxed font-sansbody">
              Unlock faster workflows, smarter decisions and effortless productivity with AI-powered solutions designed to scale with your business.
            </p>
          </div>
        </div>

      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-12 my-6 border-b border-neutral-200">
        
        {/* Stat 1 */}
        <div className="flex items-baseline gap-4">
          <span className="text-red-600 text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight font-sansbody">
            10x
          </span>
          <span className="text-xs text-neutral-500 max-w-[120px] leading-snug font-sansbody font-medium">
            Faster workflow execution
          </span>
        </div>

        {/* Stat 2 */}
        <div className="flex items-baseline gap-4">
          <span className="text-red-600 text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight font-sansbody">
            85%
          </span>
          <span className="text-xs text-neutral-500 max-w-[120px] leading-snug font-sansbody font-medium">
            Less repetitive work
          </span>
        </div>

        {/* Stat 3 */}
        <div className="flex items-baseline gap-4">
          <span className="text-red-600 text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight font-sansbody">
            24/7
          </span>
          <span className="text-xs text-neutral-500 max-w-[120px] leading-snug font-sansbody font-medium">
            24/7 HIPAA-Compliant Care
          </span>
        </div>

      </div>

      {/* Feature Video / Image Showcase Card */}
      <div 
        onClick={() => setIsVideoModalOpen(true)}
        className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-neutral-300 shadow-2xl bg-neutral-950 group cursor-pointer aspect-[16/9] md:aspect-[21/9]"
      >
        <img
          src={featureBlurredFace}
          alt="Cinematic motion blur monochromatic portrait representing intelligent AI perception"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-1000 ease-out"
        />

        {/* Subtle Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/20" />

        {/* Play Icon Trigger & Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white z-10">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-red-600 group-hover:border-red-500 shadow-2xl">
            <Play className="w-7 h-7 fill-white text-white ml-1" />
          </div>
          <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-neutral-200 bg-neutral-900/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-neutral-700">
            Watch AxionAI in Action (2 Min Demo)
          </span>
        </div>

        {/* Bottom Banner Details inside the Video Container */}
        <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-white z-10 pointer-events-none">
          <div className="flex items-center gap-2 bg-neutral-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-neutral-800 text-xs">
            <CheckCircle2 className="w-4 h-4 text-red-500" />
            <span>Zero Data Retained outside HIPAA Sandbox</span>
          </div>
          <div className="flex items-center gap-2 bg-neutral-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-neutral-800 text-xs">
            <Sparkles className="w-4 h-4 text-red-400" />
            <span>Instant EHR Integration (Epic, Cerner, Athena)</span>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-white shadow-2xl">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-800 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mb-4">
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest">Platform Demo</span>
              <h3 className="font-serifheading text-2xl md:text-3xl">AxionAI Clinical Workflow Automation</h3>
            </div>
            <div className="aspect-video bg-neutral-950 rounded-xl overflow-hidden flex flex-col items-center justify-center border border-neutral-800 p-8 text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center border border-red-500/30">
                <Sparkles className="w-8 h-8" />
              </div>
              <p className="text-neutral-300 max-w-md text-sm">
                Experience real-time clinical notes processing, ambient listening transcription, and diagnostic support.
              </p>
              <button
                onClick={() => {
                  setIsVideoModalOpen(false);
                  onOpenGetStarted();
                }}
                className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all"
              >
                Schedule Live Product Demo
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
