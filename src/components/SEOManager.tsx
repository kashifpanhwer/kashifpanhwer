import React, { useEffect } from 'react';

interface SEOManagerProps {
  isToolsModalOpen: boolean;
}

export const SEOManager: React.FC<SEOManagerProps> = ({ isToolsModalOpen }) => {
  useEffect(() => {
    if (isToolsModalOpen) {
      document.title = "Web Tools Portal | Interactive Web Apps & OSINT Tools by Mr Kashif";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", "Explore 9+ live interactive web tools, photo editors, OSINT tools, earning hubs, and web utilities built by Mr Kashif (Kashif Panhwer), the best web developer in Sindh.");
      }
      return;
    }

    const sections = [
      {
        id: 'hero',
        title: 'Mr Kashif | Best Web Developer in Sindh & Mirpurkhas (Kashif Tech)',
        desc: 'Official portfolio of Mr Kashif (Kashif Panhwer) - Top full stack web developer, React specialist, and AI creator based in Mirpurkhas, Sindh.'
      },
      {
        id: 'about',
        title: 'About Mr Kashif | Software Engineer & Web Developer in Sindh',
        desc: 'Learn about Mr Kashif Panhwer (Mr Kashif / Kashif Tech), full stack web developer specializing in React.js, Tailwind CSS, TypeScript, and AI tools in Mirpurkhas.'
      },
      {
        id: 'skills',
        title: 'Mr Kashif Tech Stack & Skills | React.js, AI & Graphic Design',
        desc: 'Discover the technical skills, web tools, programming frameworks, and video editing expertise of Mr Kashif Panhwer.'
      },
      {
        id: 'gallery',
        title: 'Visual Photo Gallery | Mr Kashif Creative Portfolio & Retouching',
        desc: 'Browse Mr Kashif Panhwer\'s visual photo folders, digital artwork, fashion portraits, and creative edits.'
      },
      {
        id: 'socials',
        title: 'Social Links | Connect with Mr Kashif on TikTok, Instagram & WhatsApp',
        desc: 'Connect with Mr Kashif on social media - Instagram @kashif_panhwer05, TikTok @kashif_panhwer05, and WhatsApp direct contact.'
      },
      {
        id: 'quotes',
        title: 'Developer Philosophy & Motivation | Mr Kashif',
        desc: 'Daily developer motivation, tech quotes, and software design philosophy by Mr Kashif Panhwer.'
      },
      {
        id: 'contact',
        title: 'Contact Mr Kashif | Hire Best Web Developer in Mirpurkhas & Sindh',
        desc: 'Get in touch with Mr Kashif for custom web development, frontend solutions, React projects, and AI software tools.'
      }
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const secEl = document.getElementById(sections[i].id);
        if (secEl && secEl.offsetTop <= scrollPosition) {
          if (document.title !== sections[i].title) {
            document.title = sections[i].title;
          }
          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc && metaDesc.getAttribute("content") !== sections[i].desc) {
            metaDesc.setAttribute("content", sections[i].desc);
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isToolsModalOpen]);

  return null;
};
