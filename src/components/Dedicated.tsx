import React from 'react';
import Image from 'next/image';

const Dedicated = () => {
  const roles = [
    { title: 'Web Developer', color: '#3B82F6' },
    { title: 'UI/UX Designer', color: '#FF4D6D' },
    { title: 'Brand Designer', color: '#FFB703' },
    { title: 'Illustrator', color: '#06D6A0' },
    { title: '3D Designer', color: '#8338EC' },
    { title: 'Motion Designer', color: '#FF7B00' },
    { title: 'Creative Director', color: '#EF233C' },
    { title: 'Product Designer', color: '#FB6F92' },
  ];

  const marqueeImages = [
    'databerry.webp', 'freu.webp', 'limrun.webp', 'rivermarkets.webp', 
    'rixx.webp', 'unabyss.webp', 'yansu.webp'
  ];

  return (
    <section id="dedicated" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="relative h-[500px] flex items-center justify-center border border-white/5 rounded-[100px] md:rounded-[200px]">
          <h2 className="text-4xl md:text-6xl font-medium text-center leading-tight">
            A dedicated team, <br />
            fully embedded
          </h2>
          
          {/* Animated/Positioned Pills */}
          <div className="absolute inset-0 hidden md:block">
            {roles.map((role, idx) => {
              const angle = (idx / roles.length) * 2 * Math.PI;
              const x = 50 + 40 * Math.cos(angle);
              const y = 50 + 35 * Math.sin(angle);
              return (
                <div 
                  key={role.title}
                  className="absolute px-4 py-2 rounded-full text-black text-sm font-medium whitespace-nowrap"
                  style={{ 
                    left: `${x}%`, 
                    top: `${y}%`, 
                    backgroundColor: role.color,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {role.title}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-[#050505] py-12 border-y border-white/5">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeImages, ...marqueeImages].map((img, i) => (
            <div key={i} className="mx-12 flex-shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <Image 
                src={`/marquee/${img}`} 
                alt="" 
                width={120} 
                height={40} 
                className="h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 md:grid-cols-8">
         <div className="md:col-span-4 text-white/40">
           We&apos;re ready to revolutionize your product
         </div>
         <div className="md:col-span-4 text-right">
           <a href="https://cal.com/verteal/15min" className="text-xl hover:text-[#ff4d2e] transition-colors">Let&apos;s work together</a>
         </div>
      </div>
    </section>
  );
};

export default Dedicated;
