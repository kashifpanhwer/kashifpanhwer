import React, { useState } from 'react';
import { Sparkles, Bot, ShieldCheck, Check, Copy, ArrowRight } from 'lucide-react';

export const InteractiveDemo: React.FC = () => {
  const sampleNotes = [
    {
      title: 'Cardiology Follow-up',
      note: 'Patient is a 64-year-old male presenting for routine cardiology follow-up post-PCI 6 months ago. Reports mild fatigue during strenuous walking, no chest pain, no orthopnea. BP 138/84, HR 68 bpm. Current meds: Aspirin 81mg, Atorvastatin 80mg, Metoprolol 50mg.',
    },
    {
      title: 'Pediatric Acute Visit',
      note: '8-year-old female brought in by parent due to 2-day history of low-grade fever (100.8°F), sore throat, and decreased appetite. On examination: Erythematous pharynx with bilateral tonsillar exudates, tender anterior cervical lymphadenopathy. Rapid strep swab pending.',
    },
    {
      title: 'Internal Med Routine',
      note: '52-year-old female with history of Type 2 Diabetes Mellitus and hypertension. HbA1c today is 7.8% (down from 8.4%). Compliant with Metformin 1000mg BID and Lisinopril 20mg daily. Renal panel normal. Recommended lifestyle counseling and follow-up in 3 months.',
    },
  ];

  const [selectedSample, setSelectedSample] = useState(0);
  const [customText, setCustomText] = useState(sampleNotes[0].note);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [summaryResult, setSummaryResult] = useState<{
    summary: string;
    actionableItems: string[];
    icdCodes: string[];
    riskAssessment: string;
  }>({
    summary: '64yo male post-PCI (6mo). Mild exertion fatigue without angina or dyspnea. BP slightly elevated at 138/84.',
    actionableItems: ['Assess medication adherence for Metoprolol', 'Order routine follow-up Lipid Panel & ECG', 'Schedule 3-month follow-up visit'],
    icdCodes: ['Z95.5 (Presence of coronary angioplasty implant)', 'I10 (Essential hypertension)', 'R53.83 (Other fatigue)'],
    riskAssessment: 'Low to Moderate cardiovascular risk. Stable post-procedure baseline.',
  });

  const handleSelectSample = (index: number) => {
    setSelectedSample(index);
    setCustomText(sampleNotes[index].note);
    processAI(sampleNotes[index].note);
  };

  const processAI = (text: string) => {
    setIsProcessing(true);
    setTimeout(() => {
      if (text.includes('64-year-old')) {
        setSummaryResult({
          summary: '64yo male post-PCI (6mo). Mild exertion fatigue without angina or dyspnea. BP slightly elevated at 138/84.',
          actionableItems: ['Assess medication adherence for Metoprolol', 'Order routine follow-up Lipid Panel & ECG', 'Schedule 3-month follow-up visit'],
          icdCodes: ['Z95.5 (Presence of coronary angioplasty implant)', 'I10 (Essential hypertension)', 'R53.83 (Other fatigue)'],
          riskAssessment: 'Low to Moderate cardiovascular risk. Stable post-procedure baseline.',
        });
      } else if (text.includes('8-year-old')) {
        setSummaryResult({
          summary: '8yo female presenting with acute pharyngitis, low-grade fever (100.8°F), tonsillar exudates, and anterior cervical lymphadenopathy.',
          actionableItems: ['Review pending Rapid Strep Antigen Test', 'Consider Amoxicillin regimen if strep positive', 'Advise supportive hydration & analgesia'],
          icdCodes: ['J02.9 (Acute pharyngitis)', 'R50.9 (Fever, unspecified)', 'R59.0 (Localized lymphadenopathy)'],
          riskAssessment: 'Low risk acute bacterial/viral infection. Standard outpatient resolution expected.',
        });
      } else {
        setSummaryResult({
          summary: '52yo female with T2DM and HTN showing glycemic improvement (HbA1c 7.8% vs prior 8.4%). Compliant with oral hypoglycemics.',
          actionableItems: ['Continue Metformin 1000mg BID & Lisinopril 20mg', 'Encourage dietary modifications & physical activity', 'Recheck HbA1c in 90 days'],
          icdCodes: ['E11.9 (Type 2 diabetes mellitus without complications)', 'I10 (Essential primary hypertension)'],
          riskAssessment: 'Controlled chronic metabolic state. Positive glycemic trajectory.',
        });
      }
      setIsProcessing(false);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryResult.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="bg-[#121212] border border-neutral-800 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
        
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-red-950 border border-red-800 text-red-400 text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                Interactive AI Sandbox
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" />
                HIPAA Sandbox Mode
              </span>
            </div>
            <h3 className="font-serifheading text-3xl sm:text-4xl text-white">
              Try AxionAI Clinical Note Summarizer
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {sampleNotes.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectSample(idx)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all ${
                  selectedSample === idx
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                {sample.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left: Input Note */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center justify-between">
              <span>Unstructured Clinical Transcription / Note</span>
              <span className="text-[11px] text-neutral-500">Live EHR Stream</span>
            </label>
            <textarea
              value={customText}
              onChange={(e) => {
                setCustomText(e.target.value);
                setSelectedSample(-1);
              }}
              rows={7}
              className="w-full bg-neutral-900/90 border border-neutral-700/80 rounded-2xl p-4 text-xs sm:text-sm text-neutral-200 focus:outline-none focus:border-red-500 font-mono leading-relaxed resize-none shadow-inner"
              placeholder="Paste raw doctor notes or patient visit audio transcription..."
            />
            <button
              onClick={() => processAI(customText)}
              disabled={isProcessing}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-xs sm:text-sm py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg active:scale-98 disabled:opacity-50 cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing Clinical AI Pipeline...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate HIPAA AI Summary & ICD Codes</span>
                </>
              )}
            </button>
          </div>

          {/* Right: AI Output */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 flex flex-col justify-between relative min-h-[300px]">
            {isProcessing ? (
              <div className="absolute inset-0 bg-neutral-900/90 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center gap-3 z-20">
                <Bot className="w-10 h-10 text-red-500 animate-bounce" />
                <span className="text-xs text-neutral-400 font-mono">Synthesizing clinical entities & ICD-10 codes...</span>
              </div>
            ) : null}

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-red-500" />
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">AxionAI Output</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 bg-neutral-800 px-2.5 py-1 rounded-md"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Summary */}
              <div>
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
                  Structured Clinical Summary
                </span>
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed bg-neutral-950 p-3 rounded-xl border border-neutral-800/80">
                  {summaryResult.summary}
                </p>
              </div>

              {/* Actionable Next Steps */}
              <div>
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
                  Actionable Care Plan
                </span>
                <ul className="space-y-1">
                  {summaryResult.actionableItems.map((item, idx) => (
                    <li key={idx} className="text-xs text-neutral-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggested ICD-10 Codes */}
              <div>
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1.5">
                  Suggested ICD-10 Codes
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {summaryResult.icdCodes.map((code, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-red-950/80 text-red-300 border border-red-800/60 px-2.5 py-1 rounded-md font-mono"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800/80 mt-4 flex items-center justify-between text-[11px] text-neutral-400">
              <span>Risk: <strong className="text-neutral-200">{summaryResult.riskAssessment}</strong></span>
              <span className="text-emerald-400 font-semibold">100% EHR Formatted</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
