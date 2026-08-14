import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, Copy, Check, Send, Sparkles, MapPin, ExternalLink, Clock } from 'lucide-react';
import { TikTokIcon, InstagramIcon, WhatsAppIcon } from './SocialLinks';

export const ContactSection: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  // Message Form State
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sentStatus, setSentStatus] = useState<string | null>(null);

  const phoneNum = '923162563671';
  const formattedPhone = '+92 316 2563671';
  const emailAddr = 'kashifpanhwe@gmail.com';

  const copyToClipboard = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Send via WhatsApp URL redirect
    const encodedText = encodeURIComponent(`Hi Kashif! My name is ${name || 'a visitor'}. ${message}`);
    const whatsappUrl = `https://wa.me/${phoneNum}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSentStatus('Opening WhatsApp message...');
    setTimeout(() => {
      setName('');
      setMessage('');
      setSentStatus(null);
    }, 3000);
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 max-w-7xl mx-auto w-full">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-red-100/80 border border-red-300 text-red-700 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Let's Work Together</span>
        </div>
        <h2 className="font-serifheading text-3xl sm:text-4xl lg:text-5xl font-normal text-neutral-900 tracking-tight">
          Get in Touch with Kashif
        </h2>
        <p className="text-neutral-600 text-sm sm:text-base max-w-2xl mt-3 font-sansbody">
          Have a project idea, website request, or collaboration opportunity? Reach out directly via WhatsApp, TikTok, Instagram, or Email!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        
        {/* Left Column: Direct Contact Info Cards */}
        <div className="flex flex-col gap-5 justify-between">
          
          {/* Phone / WhatsApp Card */}
          <div className="bg-white border border-neutral-200/90 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">WhatsApp & Phone</span>
                  <h3 className="text-xl font-bold text-neutral-900 mt-0.5">{formattedPhone}</h3>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(phoneNum, 'phone')}
                className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 p-2.5 rounded-xl transition-all border border-neutral-200 cursor-pointer"
                title="Copy Phone Number"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center gap-3 mt-6 pt-4 border-t border-neutral-100">
              <a
                href={`https://wa.me/${phoneNum}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`tel:+${phoneNum}`}
                className="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition-all border border-neutral-200 cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Direct Call</span>
              </a>
            </div>
          </div>

          {/* Social Profiles Grid Card */}
          <div className="bg-[#111111] border border-neutral-800 text-white rounded-3xl p-6 shadow-md">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Social Channels</span>
            <h3 className="text-lg font-bold text-white mt-1 mb-4">Follow & Connect</h3>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://tiktok.com/@kashif_panhwer05"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-900 hover:bg-black text-white p-3 rounded-2xl border border-neutral-800 hover:border-cyan-500/60 transition-all flex items-center gap-2.5 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-cyan-950 border border-cyan-700/50 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                  <TikTokIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold font-sansbody">TikTok</p>
                  <p className="text-[10px] text-neutral-400 font-mono">@kashif_panhwer05</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/kashif_panhwer05?igsh=bzgxcGcxdHhlemxj"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-900 hover:bg-black text-white p-3 rounded-2xl border border-neutral-800 hover:border-pink-500/60 transition-all flex items-center gap-2.5 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-pink-950 border border-pink-700/50 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
                  <InstagramIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold font-sansbody">Instagram</p>
                  <p className="text-[10px] text-neutral-400 font-mono">@kashif_panhwer05</p>
                </div>
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-white border border-neutral-200/90 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-700">Email Address</span>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mt-0.5 break-all">{emailAddr}</h3>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(emailAddr, 'email')}
                className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 p-2.5 rounded-xl transition-all border border-neutral-200 cursor-pointer shrink-0"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100">
              <a
                href={`mailto:${emailAddr}`}
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Send Direct Email</span>
              </a>
            </div>
          </div>

          {/* Location & Availability Note */}
          <div className="bg-[#121212] text-white rounded-3xl p-6 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-red-500 shrink-0" />
              <div>
                <span className="text-xs text-neutral-400">Location</span>
                <p className="text-sm font-bold text-white">Mirpurkhas, Sindh, Pakistan</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 text-xs px-3 py-1.5 rounded-full font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>Available Now</span>
            </div>
          </div>

        </div>

        {/* Right Column: Direct Message Form */}
        <div className="bg-white border border-neutral-200/90 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-neutral-900 mb-1">
              Send a Quick Message
            </h3>
            <p className="text-neutral-600 text-xs sm:text-sm mb-6 font-sansbody">
              Type your message below to connect with Kashif Panhwer directly on WhatsApp.
            </p>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-700 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Smith"
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-red-500 font-sansbody"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-700 mb-1.5">
                  Message / Project Brief
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Kashif, I need a website for my business..."
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-red-500 font-sansbody"
                />
              </div>

              {sentStatus && (
                <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-center">
                  {sentStatus}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

