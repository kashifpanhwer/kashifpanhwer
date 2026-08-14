import React from 'react';
import { FileText, Mic, BrainCircuit, ShieldCheck, Database, Zap, Sparkles } from 'lucide-react';

interface PlatformFeaturesProps {
  onOpenGetStarted: () => void;
}

export const PlatformFeatures: React.FC<PlatformFeaturesProps> = ({ onOpenGetStarted }) => {
  const features = [
    {
      icon: FileText,
      title: 'Automated Clinical Summarization',
      description: 'Transform length patient charts, lab reports, and consultation notes into concise, actionable summaries in seconds.',
      tag: 'Core Intelligence',
    },
    {
      icon: Mic,
      title: 'Ambient Voice Scribes',
      description: 'Hands-free ambient scribing during patient visits that accurately captures clinical nuance with zero manual transcription.',
      tag: 'Real-time AI',
    },
    {
      icon: BrainCircuit,
      title: 'Predictive Diagnostic Insights',
      description: 'Surfaces subtle risk factors and diagnostic evidence to support clinical decision-making with evidence-backed citations.',
      tag: 'Clinical Ops',
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise HIPAA Compliance',
      description: 'End-to-end encryption, Zero-retention LLM sandboxes, and audit logs built to meet stringent healthcare privacy laws.',
      tag: 'Security & Trust',
    },
    {
      icon: Database,
      title: 'Bi-Directional EHR Sync',
      description: 'Seamless integration with Epic, Cerner, AthenaHealth, and major FHIR/HL7 compliant healthcare databases.',
      tag: 'Interoperability',
    },
    {
      icon: Zap,
      title: 'Smart Billing & Coding',
      description: 'Automatically maps clinical notes to correct ICD-10 and CPT codes, reducing claim rejections and documentation drift.',
      tag: 'Revenue Ops',
    },
  ];

  return (
    <section id="platform" className="py-16 md:py-24 px-4 max-w-7xl mx-auto border-t border-neutral-200">
      
      {/* Top Tag & Headline */}
      <div className="flex flex-col gap-4 mb-14">
        <div>
          <span className="inline-block bg-[#fce8eb] border border-[#f8b4be] text-[#c51d38] text-[11px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider">
            Powerful AI solutions
          </span>
        </div>

        <h2 className="font-serifheading text-4xl sm:text-5xl lg:text-6xl font-normal text-neutral-900 max-w-3xl leading-[1.15]">
          One intelligent platform for everything your team needs
        </h2>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => {
          const IconComp = feature.icon;
          return (
            <div
              key={idx}
              className="bg-white border border-neutral-200/90 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:border-red-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-full">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="font-serifheading text-2xl font-normal text-neutral-900 mb-2 group-hover:text-red-700 transition-colors">
                  {feature.title}
                </h3>

                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed font-sansbody">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-semibold text-red-600 group-hover:translate-x-1 transition-transform">
                <span>Explore capability</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
