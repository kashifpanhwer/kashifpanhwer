import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Is AxionAI fully HIPAA compliant and secure?',
      answer: 'Yes. AxionAI operates strictly within dedicated zero-data-retention sandboxes. All data in transit and at rest is encrypted with AES-256 and TLS 1.3. BAA (Business Associate Agreements) are provided for all enterprise tier healthcare providers.',
    },
    {
      question: 'Which EHR systems does AxionAI integrate with?',
      answer: 'AxionAI supports seamless bi-directional integration with major EHR platforms including Epic Systems, Cerner / Oracle Health, AthenaHealth, Allscripts, and eClinicalWorks using standard FHIR R4 APIs and HL7 v2 message buses.',
    },
    {
      question: 'How does AxionAI handle ambient voice transcription during patient visits?',
      answer: 'Our proprietary ambient listening models filter out ambient noise and side conversations to isolate clinical dialogue, automatically structuring conversations into standard SOAP notes, diagnostic orders, and ICD-10 coding tags.',
    },
    {
      question: 'What is the implementation timeline for healthcare organizations?',
      answer: 'For cloud-hosted deployments, initial integration and EHR testing can be completed in as little as 48 to 72 hours. Custom on-premises or private cloud deployments typically take 1 to 2 weeks.',
    },
    {
      question: 'Does AxionAI replace clinician decision-making?',
      answer: 'No. AxionAI is designed strictly as a clinical decision-support and administrative automation co-pilot. All AI-generated notes, summaries, and diagnostic suggestions require clinician review and sign-off.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 px-4 max-w-4xl mx-auto border-t border-neutral-200">
      
      {/* Header */}
      <div className="text-center flex flex-col items-center gap-3 mb-12">
        <span className="inline-block bg-[#fce8eb] border border-[#f8b4be] text-[#c51d38] text-[11px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wider">
          Got Questions?
        </span>
        <h2 className="font-serifheading text-4xl sm:text-5xl font-normal text-neutral-900">
          Frequently Asked Questions
        </h2>
        <p className="text-neutral-600 text-xs sm:text-sm max-w-lg font-sansbody">
          Everything you need to know about implementing AxionAI across your clinical operations and healthcare teams.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-serifheading text-xl sm:text-2xl text-neutral-900 hover:text-red-600 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <div className={`w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-red-50 text-red-600' : 'text-neutral-500'}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-0 text-neutral-600 text-xs sm:text-sm leading-relaxed font-sansbody border-t border-neutral-100 mt-2 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
};
