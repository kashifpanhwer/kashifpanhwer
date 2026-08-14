import React from 'react';

export const MarqueeBanner: React.FC = () => {
  const items = [
    'Design',
    'App Design',
    'Dashboard',
    'Wireframe',
    'User Research',
    'Full-Stack Development',
    'Web Hosting',
    'AI Engineering',
    'PicsArt Visuals',
    'Mobile UI/UX',
  ];

  return (
    <div className="w-full bg-[#FF532A] text-white py-4 sm:py-5 overflow-hidden select-none shadow-lg -rotate-1 sm:-rotate-1 scale-105 my-4">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center gap-6 sm:gap-8 mx-3 sm:mx-4">
            <span className="text-xl sm:text-3xl font-extrabold font-outfit uppercase tracking-tight text-white">
              {item}
            </span>
            <span className="text-lg sm:text-2xl text-amber-300">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
